/* ProductCard.jsx */
import "./ProductCard.css";

const CATEGORY_ICONS = {
  cleanser:"🧼", serum:"💧", moisturizer:"🫧", sunscreen:"☀️",
  toner:"🌿", foundation:"💄", concealer:"✨", blush:"🌸",
  lipstick:"💋", eyeliner:"👁️", setting_spray:"💨",
};

export default function ProductCard({ product, index = 0 }) {
  const stars = Math.round(product.rating);
  return (
    <div className="pc-card" style={{ animationDelay: `${index * 60}ms` }}>
      <div className="pc-img-wrap">
        <span className="pc-icon">{CATEGORY_ICONS[product.category] || "🛍️"}</span>
        <span className="pc-category">{product.category}</span>
      </div>
      <div className="pc-body">
        <div className="pc-brand">{product.brand}</div>
        <h3 className="pc-name">{product.name}</h3>
        <p className="pc-desc">{product.description}</p>
        <div className="pc-footer">
          <span className="pc-price">₹{product.price.toLocaleString()}</span>
          <span className="pc-stars">{"★".repeat(stars)}{"☆".repeat(5 - stars)}</span>
          <span className="pc-rating">{product.rating}</span>
        </div>
      </div>
    </div>
  );
}
