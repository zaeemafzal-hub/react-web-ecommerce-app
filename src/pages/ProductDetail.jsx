import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../CartContext";
import ProductCard from "../components/ProductCard";


export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart, cartItems } = useCart();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);

        // Fetch related products
        return fetch(`https://fakestoreapi.com/products/category/${data.category}`);
      })
      .then((res) => res.json())
      .then((data) => {
        setRelatedProducts(data.filter((p) => p.id !== parseInt(id)));
      })
      .catch((err) => console.error(err));
  }, [id]);

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
  };

  if (loading) return <p className="loading">Loading...</p>;
  if (!product) return <p className="loading">Product not found</p>;

  // Check if product is already in cart
  const inCart = cartItems.some(item => item.id === product.id);

  return (
    <div className="product-detail-container">

      {/* Breadcrumb */}
      <nav className="breadcrumb">
        <Link to="/">Home</Link> &gt; <span>{product.title}</span>
      </nav>

      {/* Product Info */}
      <div className="product-detail">
        <img src={product.image} alt={product.title} className="product-image" />
        <div className="product-info">
          <h1>{product.title}</h1>
          <h3 className="price">${product.price}</h3>
          <p className="description">{product.description}</p>

          {/* Quantity Selector */}
          <div className="quantity-selector">
            <span>Quantity:</span>
            <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity(q => q + 1)}>+</button>
          </div>

          {/* Add to Cart / In Cart */}
          <button
            className={`btn add-cart-btn ${inCart ? 'in-cart' : ''}`}
            onClick={handleAddToCart}
            disabled={inCart}
          >
            {inCart ? 'In Cart' : 'Add to Cart'}
          </button>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="related-products">
          <h2>Related Products</h2>
          <div className="product-grid">
            {relatedProducts.map(p => (
              <Link key={p.id} to={`/product/${p.id}`} className="related-link">
                <ProductCard product={p} />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
