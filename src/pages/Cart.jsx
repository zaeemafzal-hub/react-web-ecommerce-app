// src/pages/Cart.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();
  const navigate = useNavigate();

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const shipping = subtotal > 0 ? (subtotal > 100 ? 0 : 9.99) : 0;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="cart">
        <div className="cart-empty">
          <div className="cart-empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add some products to get started.</p>
          <Link
            to="/"
            className="btn"
            style={{
              display: "inline-block",
              padding: "12px 28px",
              borderRadius: "var(--radius-md)",
            }}
          >
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart-header">
        <h1>Your Cart</h1>
        <p className="cart-count">
          {cartItems.length} item{cartItems.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="cart-layout">
        {/* Items */}
        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="cart-item-image-wrap">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="cart-info">
                <h3>{item.title}</h3>
                <p className="cart-info-price">${item.price.toFixed(2)}</p>
                <div className="quantity-controls">
                  <button
                    onClick={() =>
                      item.quantity === 1
                        ? removeFromCart(item.id)
                        : updateQuantity(item.id, item.quantity - 1)
                    }
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="cart-item-actions">
                <span className="cart-subtotal">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="cart-summary-panel">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
          </div>
          {subtotal > 0 && subtotal <= 100 && (
            <p
              style={{
                fontSize: "12px",
                color: "var(--clr-ink-3)",
                marginTop: "6px",
                lineHeight: 1.5,
              }}
            >
              Add ${(100 - subtotal).toFixed(2)} more for free shipping
            </p>
          )}
          <div className="summary-row total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button
            className="checkout-btn"
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout →
          </button>

          <Link
            to="/"
            style={{
              display: "block",
              textAlign: "center",
              marginTop: "12px",
              fontSize: "13px",
              color: "var(--clr-ink-3)",
            }}
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
