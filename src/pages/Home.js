import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { foodService } from '../services/authService';

const Home = () => {
  const { user } = useAuth();
  const { addToCart, getTotalItems } = useCart();
  const [featuredItems, setFeaturedItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedItems();
  }, []);

  const loadFeaturedItems = async () => {
    try {
      const items = await foodService.getFoodItems();
      setFeaturedItems(items.slice(0, 3));
    } catch (error) {
      console.error('Error loading items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (item) => {
    addToCart(item, 1);
    alert(`${item.name} added to cart!`);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="container">
      <div className="card" style={{ background: '#FF6B35', color: 'white', textAlign: 'center' }}>
        <h1>Welcome, {user?.displayName || user?.email}!</h1>
        <p>What would you like to eat today?</p>
      </div>

      <div className="card">
        <h3>Cart Summary</h3>
        <p>Items in cart: <strong>{getTotalItems()}</strong></p>
      </div>

      <div className="card">
        <h3>Featured Items</h3>
        <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          {featuredItems.map((item) => (
            <div key={item.id} className="card">
              <h4>{item.name}</h4>
              <p>{item.description}</p>
              <p style={{ color: '#FF6B35', fontWeight: 'bold' }}>
                ${item.price?.toFixed(2)}
              </p>
              <button 
                className="btn btn-primary"
                onClick={() => handleAddToCart(item)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;