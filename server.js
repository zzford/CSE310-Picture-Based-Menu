// Get Joy ordering server. Keeps the Square access token private.
// Requires Node 18+. Run: npm install && npm start
require('dotenv').config();
const express = require('express');
const crypto = require('crypto');

const { SQUARE_ACCESS_TOKEN, SQUARE_APP_ID, SQUARE_LOCATION_ID, SQUARE_ENV = 'production', PORT = 3000 } = process.env;

//const SQ = 'https://connect.squareup.com/v2'; // sandbox. Production: https://connect.squareup.com/v2
const isProd = SQUARE_ENV.toLowerCase() === 'production';
const SQ = isProd
  ? 'https://connect.squareup.com/v2'
  : 'https://connect.squareupsandbox.com/v2';

const live = Boolean(SQUARE_ACCESS_TOKEN && SQUARE_LOCATION_ID);

const app = express();
app.use(express.json());
app.use(express.static('public'));

async function sq(path, opts = {}) {
  const r = await fetch(SQ + path, {
    ...opts,
    headers: { 'Square-Version': '2024-10-17', Authorization: `Bearer ${SQUARE_ACCESS_TOKEN}`, 'Content-Type': 'application/json' },
  });
  const j = await r.json();
  if (!r.ok){
    const msg = j.errors?.map((e) => e.detail || e.code).join('; ') || JSON.stringify(j);
    throw new Error(msg);
  }
  return j;
}

// Sample menu used until Square credentials are in .env
const MOCK = {
  categories: [{ id: 'ic', name: 'Ice Cream', art: 'cone' }, { id: 'cf', name: 'Coffee', art: 'cup' }],
  items: [
    { id: 'm1', categoryId: 'ic', name: 'Vanilla', image: null, variations: [{ id: 'v1', name: 'Small', price: 400 }, { id: 'v2', name: 'Large', price: 550 }], modifiers: [] },
    { id: 'm2', categoryId: 'ic', name: 'Chocolate', image: null, variations: [{ id: 'v3', name: 'Small', price: 400 }, { id: 'v4', name: 'Large', price: 550 }], modifiers: [] },
    { id: 'm3', categoryId: 'cf', name: 'Latte', image: null, variations: [{ id: 'v5', name: 'Small', price: 450 }, { id: 'v6', name: 'Large', price: 575 }], modifiers: [] },
  ],
};

app.get('/api/menu', async (_req, res) => {
  if (!live) return res.json({ mock: true, ...MOCK });
  try {
    let objects = [], cursor;
    do {
      const q = `/catalog/list?types=ITEM,CATEGORY,IMAGE,MODIFIER_LIST${cursor ? '&cursor=' + cursor : ''}`;
      const j = await sq(q);
      objects = objects.concat(j.objects || []);
      cursor = j.cursor;
    } while (cursor);

    const by = (t) => objects.filter((o) => o.type === t && !o.is_deleted);
    const imgs = Object.fromEntries(by('IMAGE').map((i) => [i.id, i.image_data.url]));
    const mods = Object.fromEntries(
      by('MODIFIER_LIST').map((m) => [
        m.id,
        {
          id: m.id,
          name: m.modifier_list_data.name,
          multi: m.modifier_list_data.selection_type === 'MULTIPLE',
          options: (m.modifier_list_data.modifiers || []).map((o) => ({
            id: o.id,
            name: o.modifier_data.name,
            price: o.modifier_data.price_money?.amount || 0,
          })),
        },
      ])
    );
    const categories = by('CATEGORY').map((c) => ({ id: c.id, name: c.category_data.name }));
    const items = by('ITEM').map((i) => {
      const d = i.item_data;
      return {
        id: i.id,
        name: d.name,
        categoryId: d.categories?.[0]?.id || d.reporting_category?.id || d.category_id || null,
        image: imgs[(d.image_ids || [])[0]] || null,
        variations: (d.variations || []).map((v) => ({
          id: v.id,
          name: v.item_variation_data.name,
          price: v.item_variation_data.price_money?.amount || 0,
        })),
        modifiers: (d.modifier_list_info || [])
          .map((m) => mods[m.modifier_list_id])
          .filter(Boolean),
      };
    });

    const known = new Set(categories.map((c) => c.id));
    items.forEach((i) => {
      if (!known.has(i.categoryId)) i.categoryId = 'more';
    });
    if (items.some((i) => i.categoryId === 'more')) {
      categories.push({ id: 'more', name: 'More' });
    }
    const shown = categories.filter((c) => items.some((i) => i.categoryId === c.id));
    console.log(`Square catalog: ${items.length} items, ${categories.length} categories`);
    res.json({ mock: false, categories: shown, items });
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
});

app.get('/api/config', (_req, res) => res.json({ appId: SQUARE_APP_ID, locationId: SQUARE_LOCATION_ID, live, isProd }));

//groups identical items (same variation + modifiers) for cleaner pos and kitchen tickets
function buildLineItems(cart) {
  const grouped = new Map();
  for (const item of cart) {
    const sortedMods = [...(item.modifierIds || [])].sort();
    const key = `${item.variationId}::${sortedMods.join(',')}`;
    if (grouped.has(key)) {
      grouped.get(key).qty += 1;
    } else {
      grouped.set(key, {
        variationId: item.variationId,
        modifierIds: sortedMods,
        qty: 1,
      });
    }
  }
  return Array.from(grouped.values()).map((g) => ({
    catalog_object_id: g.variationId,
    quantity: String(g.qty),
    modifiers: g.modifierIds.map((id) => ({ catalog_object_id: id })),
  }));
}


// cart: [{variationId, modifierIds:[]}], name: pickup name, sourceId: card token from Square Web Payments SDK
app.post('/api/order', async (req, res) => {
  try {
    const { cart, name, sourceId } = req.body;
    if(!Array.isArray(cart) || !cart.length){
      return res.status(400).json({ok: false, error: 'Cart is empty.'});
    }
    if (!live) return res.json({ ok: true, mock: true, orderId: 'MOCK-' + Date.now() });
    
    //1. create order w PICKUP fulfillment so it routes to POS order manager and kitchen printers
    const orderRes = await sq('/orders', {
      method: 'POST',
      body: JSON.stringify({
        idempotency_key: crypto.randomUUID(),
        order: {
          location_id: SQUARE_LOCATION_ID,
          line_items: buildLineItems(cart),
          fulfillments: [
            {
              type: 'PICKUP',
              state: 'PROPOSED',
              pickup_details: {
                recipient: { display_name: name || 'Guest' },
                schedule_type: 'ASAP',
              },
            },
          ],
        },
      }),
    });
    const o = order.order;
    const totalAmount = o.total_money?.amount || 0;

    //2. pay for the order so it triggers pos alerts and prints tickets
    if (totalAmount === 0) {
      await sq(`/orders/${o.id}/pay`, {
        method: 'POST',
        body: JSON.stringify({
          idempotency_key: crypto.randomUUID(),
          payment_ids: [],
        }),
      });
      return res.json({ ok: true, orderId: o.id, paymentId: 'FREE-ORDER' });
    }

    if (!sourceId) {
      return res.status(400).json({ ok: false, error: 'Missing payment card token.' });
    }

    const payRes = await sq('/payments', {
      method: 'POST',
      body: JSON.stringify({
        idempotency_key: crypto.randomUUID(),
        source_id: sourceId,
        location_id: SQUARE_LOCATION_ID,
        order_id: o.id,
        amount_money: o.total_money,
        autocomplete: true,
      }),
    });

    res.json({ ok: true, orderId: o.id, paymentId: payRes.payment.id });
  } catch (e) {
    console.error('Order failed:', e.message);
    res.status(400).json({ ok: false, error: e.message });
  }
});

app.listen(PORT, () =>
  console.log(
    `Get Joy ordering on http://localhost:${PORT} (${
      live ? `Square ${SQUARE_ENV.toUpperCase()}` : 'MOCK menu'
    })`
  )
);