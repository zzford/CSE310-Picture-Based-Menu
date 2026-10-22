import { useNavigate } from "react-router-dom";
import type { MenuItem } from "../../../shared/types";
import { useMenu } from "../hooks/useMenu";
import PictureCard from "./PictureCard";

const categoryLabels: Record<MenuItem["category"], string> = {
  drinks: "Drinks",
  "ice-cream": "Ice cream",
  "baked-goods": "Baked goods",
};

export default function CategoryScreen() {
  const navigate = useNavigate();
  const { menu, error, isLoading } = useMenu();
  const categories = (Object.keys(categoryLabels) as MenuItem["category"][])
    .map((category) => ({
      category,
      items: menu.filter((item) => item.category === category && item.available),
    }))
    .filter(({ items }) => items.length > 0);

  return (
    <main className="customer-page">
      <h1>Choose a menu category</h1>
      <p className="page-instructions">Choose what you would like to order.</p>
      {isLoading && <p role="status">Loading menu…</p>}
      {error && <p className="error-message" role="alert">{error}</p>}
      {!isLoading && !error && categories.length === 0 && (
        <p>No menu categories are available right now.</p>
      )}
      <section className="picture-grid" aria-label="Menu categories">
        {categories.map(({ category, items }) => (
          <div key={category}>
            <PictureCard
              className="category-option"
              imageUrl={items[0].imageUrl}
              caption={categoryLabels[category]}
              spokenLabel={categoryLabels[category]}
              onSelect={() => navigate(`/category/${category}`)}
            />
          </div>
        ))}
      </section>
    </main>
  );
}
