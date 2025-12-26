import React, { useEffect, useState } from 'react';
import ProductCard from './ProductCard';
import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';
export default function Products({ filters }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

const { cartItems } = useCart(); 


  /* FETCH API ONCE */
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const categoryMap = {
    all: '',
    men: "men's clothing",
    women: "women's clothing",
    accessories: 'jewelery',
    shoes: '', 
  };

  
  const filteredProducts = products

    .filter((product) =>
      product.title.toLowerCase().includes(filters.search.toLowerCase())
    )
    .filter((product) => {
      if (filters.category === 'all') return true;
      if (filters.category === 'shoes') return false;
      return product.category === categoryMap[filters.category];
    })
    .filter((product) => product.price <= (filters.price ?? 1000))
    .sort((a, b) => {
      if (filters.sort === 'price') return a.price - b.price;
      if (filters.sort === 'newest') return b.id - a.id;
      return 0;
    });

  return (
    <section className='products'>
      <h1>Products</h1>
      <div className='product-grid'>
        {filteredProducts.map(product => {
          const inCart = cartItems.some(item => item.id === product.id);

          return (
            <Link key={product.id} to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
              <ProductCard product={product} inCart={inCart} />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
