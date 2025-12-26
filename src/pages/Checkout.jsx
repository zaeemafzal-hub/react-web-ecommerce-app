// src/pages/Checkout.jsx
import React from "react";
import { useCart } from "../CartContext";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe("YOUR_STRIPE_PUBLIC_KEY"); // Replace with your Stripe test key

export default function Checkout() {
  const { cartItems } = useCart();

  // Calculate total for display
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Trigger Stripe Checkout
  const handlePayment = async () => {
    if (cartItems.length === 0) return;

    const stripe = await stripePromise;

    const line_items = cartItems.map(item => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.title,
          images: [item.image],
        },
        unit_amount: Math.round(item.price * 100), // Stripe expects cents
      },
      quantity: item.quantity,
    }));

    const { error } = await stripe.redirectToCheckout({
      lineItems: line_items,
      mode: "payment",
      successUrl: window.location.origin + "/payment-success",
      cancelUrl: window.location.origin + "/checkout",
    });

    if (error) {
      console.error(error);
      alert("Payment failed. Try again.");
    }
  };

  return (
    <div className="checkout">
      <h1>Checkout</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="checkout-summary">
          {cartItems.map(item => (
            <div key={item.id}>
              {item.title} x {item.quantity} = ${(item.price * item.quantity).toFixed(2)}
            </div>
          ))}
          <h2>Total: ${total.toFixed(2)}</h2>

          <button className="checkout-btn" onClick={handlePayment}>
            Pay with Card
          </button>
        </div>
      )}
    </div>
  );
}
