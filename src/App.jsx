import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Navbar from './components/Navbar';
import CartProvider from './CartContext';
import './App.css';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/CheckOut';
import PaymentSuccess from './pages/PaymentSuccess';

export default function App() {
  const [filters, setFilters] = useState({
    category: 'all',
    price: 150,
    sort: '',
    search: '',
  });

  return (
    <CartProvider>
      <Navbar filters={filters} setFilters={setFilters} />
      <Routes>
        <Route
          path='/'
          element={<Home filters={filters} setFilters={setFilters} />}
        />
        <Route path='/cart' element={<Cart />} />
        <Route path='/product/:id' element={<ProductDetail />} />{' '}
        <Route path='/checkout' element={<Checkout />} />
        <Route path='/payment-success' element={<PaymentSuccess />} />


      </Routes>
    </CartProvider>
  );
}
