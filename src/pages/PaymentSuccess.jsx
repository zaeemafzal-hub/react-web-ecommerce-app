// src/pages/PaymentSuccess.jsx
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../CartContext";

export default function PaymentSuccess() {
  const { clearCart } = useCart();

  useEffect(() => {
    // Clear cart after successful payment
    clearCart();
  }, []);

  return (
    <div className="payment-success">
      <h1>Payment Successful!</h1>
      <p>Thank you for your purchase. Your order has been placed successfully.</p>
      <Link to="/" className="btn">
        Back to Home
      </Link>
    </div>
  );
}
