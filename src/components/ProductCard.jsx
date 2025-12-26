import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "../CartContext";

export default function ProductCard({ product, inCart }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <div className="details">
        <h1>{product.title}</h1>
        <h3>${product.price}</h3>
        <button className={`btn ${inCart ? 'in-cart' : ''}`} disabled={inCart}>
          {inCart ? 'In Cart' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}

