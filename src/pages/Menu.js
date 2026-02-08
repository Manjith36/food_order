import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { foodService } from '../services/authService';

const Menu = () => {
  const { addToCart } = useCart();
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFoodItems();
  }, []);

  const loadFoodItems = async () => {
    try {
      const items = await foodService.getFoodItems();
      setFoodItems(items);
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
    return <div className="loading">Loading menu...</div>;
  }

  return (
    <div className="container">
      <h1>Menu</h1>
      
      <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
        {foodItems.map((item) => (
          <div key={item.id} className="card">
            <h3>{item.name}</h3>
            {item.category && (
              <span style={{ 
                background: '#FF6B35', 
                color: 'white', 
                padding: '4px 8px', 
                borderRadius: '4px', 
                fontSize: '12px' 
              }}>
                {item.category}
              </span>
            )}
            <p style={{ margin: '10px 0' }}>{item.description}</p>
            <p style={{ color: '#FF6B35', fontWeight: 'bold', fontSize: '18px' }}>
              ${item.price?.toFixed(2)}
            </p>
            <button 
              className="btn btn-primary"
              onClick={() => handleAddToCart(item)}
              disabled={!item.available}
              style={{ width: '100%', marginTop: '10px' }}
            >
              {item.available !== false ? 'Add to Cart' : 'Unavailable'}
            </button>
          </div>
        ))}
      </div>
      
      {foodItems.length === 0 && (
        <div className="card" style={{ textAlign: 'center' }}>
          <p>No menu items available</p>
        </div>
      )}
    </div>
  );
};

export default Menu;