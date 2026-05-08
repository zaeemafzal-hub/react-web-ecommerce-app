// src/pages/Checkout.jsx
//
// ── STRIPE INTEGRATION NOTE ──────────────────────────────────────────────────
//  Stripe's redirectToCheckout (client-only) is deprecated and requires a
//  backend to create a Checkout Session. Two options:
//
//  Option A — Stripe Payment Element (recommended, no backend needed for basic):
//    npm install @stripe/react-stripe-js @stripe/stripe-js
//    Wrap your app in <Elements stripe={stripePromise} options={...}>
//    Use <PaymentElement /> inside a form component
//
//  Option B — Backend session (full flow):
//    POST /api/create-checkout-session  →  returns { url }
//    window.location.href = url
//
//  For now this file shows a polished UI form that simulates the payment
//  flow and navigates to /payment-success on submit. Replace handleSubmit
//  with your real Stripe call when your backend is ready.
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";

function FormField({
  label,
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  required,
}) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        autoComplete="off"
      />
    </div>
  );
}

export default function Checkout() {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const subtotal = cartItems.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal > 100 ? 0 : subtotal > 0 ? 9.99 : 0;
  const total = subtotal + shipping;

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const formatCard = (v) =>
    v
      .replace(/\D/g, "")
      .replace(/(.{4})/g, "$1 ")
      .trim()
      .slice(0, 19);

  const formatExpiry = (v) => {
    const d = v.replace(/\D/g, "");
    return d.length >= 3 ? `${d.slice(0, 2)}/${d.slice(2, 4)}` : d;
  };

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim()) e.lastName = "Required";
    if (!form.email.includes("@")) e.email = "Valid email required";
    if (!form.address.trim()) e.address = "Required";
    if (form.cardNumber.replace(/\s/g, "").length < 16)
      e.cardNumber = "Invalid card number";
    if (!form.expiry.match(/^\d{2}\/\d{2}$/)) e.expiry = "MM/YY format";
    if (form.cvc.length < 3) e.cvc = "Invalid CVC";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);

    // ── Replace this block with your real Stripe call ──
    // Example with backend session:
    // const res = await fetch("/api/create-checkout-session", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ items: cartItems }),
    // });
    // const { url } = await res.json();
    // window.location.href = url;

    // Simulated payment for now:
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
    clearCart?.();
    navigate("/payment-success");
  };

  if (cartItems.length === 0) {
    return (
      <div
        className="checkout-page"
        style={{ textAlign: "center", paddingTop: 80 }}
      >
        <div style={{ fontSize: 48, marginBottom: 16 }}>🛒</div>
        <h1>Nothing to checkout</h1>
        <p style={{ color: "var(--clr-ink-3)", marginBottom: 24 }}>
          Your cart is empty.
        </p>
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
    );
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      <p className="checkout-subtitle">
        Complete your purchase — all fields are required.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="checkout-grid">
          {/* ── Left column: form ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Contact */}
            <div className="checkout-form-section">
              <p className="checkout-section-title">Contact</p>
              <div className="form-row">
                <div>
                  <FormField
                    label="First Name"
                    id="firstName"
                    placeholder="John"
                    value={form.firstName}
                    onChange={set("firstName")}
                    required
                  />
                  {errors.firstName && <ErrorMsg>{errors.firstName}</ErrorMsg>}
                </div>
                <div>
                  <FormField
                    label="Last Name"
                    id="lastName"
                    placeholder="Doe"
                    value={form.lastName}
                    onChange={set("lastName")}
                    required
                  />
                  {errors.lastName && <ErrorMsg>{errors.lastName}</ErrorMsg>}
                </div>
              </div>
              <FormField
                label="Email"
                id="email"
                type="email"
                placeholder="john@example.com"
                value={form.email}
                onChange={set("email")}
                required
              />
              {errors.email && <ErrorMsg>{errors.email}</ErrorMsg>}
            </div>

            {/* Shipping */}
            <div className="checkout-form-section">
              <p className="checkout-section-title">Shipping Address</p>
              <FormField
                label="Street Address"
                id="address"
                placeholder="123 Main St"
                value={form.address}
                onChange={set("address")}
                required
              />
              {errors.address && <ErrorMsg>{errors.address}</ErrorMsg>}
              <div className="form-row">
                <FormField
                  label="City"
                  id="city"
                  placeholder="New York"
                  value={form.city}
                  onChange={set("city")}
                />
                <FormField
                  label="ZIP Code"
                  id="zip"
                  placeholder="10001"
                  value={form.zip}
                  onChange={set("zip")}
                />
              </div>
            </div>

            {/* Payment */}
            <div className="checkout-form-section">
              <p className="checkout-section-title">Payment</p>
              <div className="card-icons">
                <span className="card-icon">VISA</span>
                <span className="card-icon">MC</span>
                <span className="card-icon">AMEX</span>
              </div>
              <div className="form-field">
                <label htmlFor="cardNumber">Card Number</label>
                <input
                  id="cardNumber"
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={form.cardNumber}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      cardNumber: formatCard(e.target.value),
                    }))
                  }
                  maxLength={19}
                />
                {errors.cardNumber && <ErrorMsg>{errors.cardNumber}</ErrorMsg>}
              </div>
              <div className="form-row">
                <div>
                  <div className="form-field">
                    <label htmlFor="expiry">Expiry</label>
                    <input
                      id="expiry"
                      type="text"
                      placeholder="MM/YY"
                      value={form.expiry}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          expiry: formatExpiry(e.target.value),
                        }))
                      }
                      maxLength={5}
                    />
                    {errors.expiry && <ErrorMsg>{errors.expiry}</ErrorMsg>}
                  </div>
                </div>
                <div>
                  <div className="form-field">
                    <label htmlFor="cvc">CVC</label>
                    <input
                      id="cvc"
                      type="text"
                      placeholder="123"
                      value={form.cvc}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          cvc: e.target.value.replace(/\D/g, "").slice(0, 4),
                        }))
                      }
                      maxLength={4}
                    />
                    {errors.cvc && <ErrorMsg>{errors.cvc}</ErrorMsg>}
                  </div>
                </div>
              </div>

              <div className="secure-badge">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                Secured with 256-bit SSL encryption
              </div>
            </div>
          </div>

          {/* ── Right column: order summary ── */}
          <div className="checkout-order-summary">
            <p className="checkout-section-title">Order Summary</p>

            <div className="checkout-summary-items">
              {cartItems.map((item) => (
                <div className="checkout-summary-item" key={item.id}>
                  <div className="checkout-item-img">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="checkout-item-info">
                    <h4>{item.title}</h4>
                    <span>Qty: {item.quantity}</span>
                  </div>
                  <span className="checkout-item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div
              style={{
                borderTop: "1px solid var(--clr-border)",
                paddingTop: 12,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <SummaryLine label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
              <SummaryLine
                label="Shipping"
                value={shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
              />
              <SummaryLine label="Total" value={`$${total.toFixed(2)}`} bold />
            </div>

            <button type="submit" className="pay-btn" disabled={loading}>
              {loading ? (
                <>
                  <Spinner /> Processing...
                </>
              ) : (
                `Pay $${total.toFixed(2)}`
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

function SummaryLine({ label, value, bold }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        fontSize: bold ? "16px" : "13px",
        fontWeight: bold ? 700 : 400,
        fontFamily: bold ? "var(--font-display)" : "var(--font-body)",
        color: bold ? "var(--clr-ink)" : "var(--clr-ink-2)",
      }}
    >
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

function ErrorMsg({ children }) {
  return (
    <p
      style={{
        fontSize: "12px",
        color: "var(--clr-danger)",
        marginTop: "-8px",
        marginBottom: "4px",
      }}
    >
      {children}
    </p>
  );
}

function Spinner() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      style={{ animation: "spin 0.8s linear infinite" }}
    >
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  );
}
