// ALL Square API calls live in this file and nowhere else.
// Develop against the Square SANDBOX. Never expose the access token to the client.

export async function getCatalog() {
  // TODO: Catalog API -> reshape into MenuItem[] (see shared/types.ts)
  throw new Error("Not implemented");
}

export async function getAvailability() {
  // TODO: Inventory API
  throw new Error("Not implemented");
}

export async function createOrder(_order: unknown) {
  // TODO: Orders API (CreateOrder) with an idempotency key
  throw new Error("Not implemented");
}

export async function takePayment(_orderId: string, _amountCents: number) {
  // TODO: Payments API or Terminal API
  throw new Error("Not implemented");
}
