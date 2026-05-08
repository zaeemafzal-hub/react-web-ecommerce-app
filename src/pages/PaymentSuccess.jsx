// src/pages/PaymentSuccess.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function PaymentSuccess() {
  return (
    <div className="payment-success">
      <div className="success-icon">✓</div>
      <h1>Order Confirmed!</h1>
      <p>
        Thank you for your purchase. A confirmation email has been sent to your
        inbox. Your order will arrive within 3–5 business days.
      </p>
      <Link to="/" className="btn">
        Continue Shopping
      </Link>
    </div>
  );
}
