import React from 'react';
import { useCart } from '../CartContext';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const navigate = useNavigate();

  const { cartItems, addToCart, removeFromCart, clearItem, cartTotal } =
    useCart();

  if (cartItems.length === 0) {
    return (
      <div className='cart-empty'>
        <h2>Your cart is empty 🛒</h2>
        <p>Add some products to get started.</p>
      </div>
    );
  }

  return (
    <section className='cart'>
      <h1>Your Cart</h1>

      <div className='cart-items'>
        {cartItems.map((item) => (
          <div className='cart-item' key={item.id}>
            <img src={item.image} alt={item.title} />

            <div className='cart-info'>
              <h3>{item.title}</h3>
              <p>${item.price}</p>

              <div className='quantity-controls'>
                <button onClick={() => removeFromCart(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => addToCart(item)}>+</button>
              </div>
            </div>

            <div className='cart-subtotal'>
              ${(item.price * item.quantity).toFixed(2)}
            </div>

            <button className='remove-btn' onClick={() => clearItem(item.id)}>
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className='cart-summary'>
        <h2>Total: ${cartTotal.toFixed(2)}</h2>

        <button
          className='checkout-btn'
          onClick={() => navigate('/checkout')}
          disabled={cartItems.length === 0}
        >
          Proceed to Checkout
        </button>
      </div>
    </section>
  );
}
