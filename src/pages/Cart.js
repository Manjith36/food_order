import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/authService';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
    } else {
      updateQuantity(itemId, newQuantity);
    }
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty');
      return;
    }

    if (!deliveryAddress.trim()) {
      alert('Please enter delivery address');
      return;
    }

    if (!phoneNumber.trim()) {
      alert('Please enter phone number');
      return;
    }

    setLoading(true);
    
    try {
      const orderData = {
        items: cartItems.map(item => ({
          foodItemId: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        deliveryAddress: deliveryAddress.trim(),
        phoneNumber: phoneNumber.trim(),
        notes: notes.trim(),
        totalAmount: getTotalPrice()
      };

      await orderService.createOrder(orderData, user.uid);
      
      clearCart();
      setDeliveryAddress('');
      setPhoneNumber('');
      setNotes('');
      
      alert('Order placed successfully!');
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <h1>Cart</h1>
        <div className="card" style={{ textAlign: 'center' }}>
          <h3>Your cart is empty</h3>
          <p>Add some delicious items from our menu!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Cart</h1>
      
      {cartItems.map((item) => (
        <div key={item.id} className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h4>{item.name}</h4>
              <p>${item.price?.toFixed(2)} each</p>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button 
                onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                className="btn btn-secondary"
                style={{ padding: '5px 10px' }}
              >
                -
              </button>
              <span style={{ minWidth: '30px', textAlign: 'center' }}>
                {item.quantity}
              </span>
              <button 
                onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                className="btn btn-secondary"
                style={{ padding: '5px 10px' }}
              >
                +
              </button>
              <span style={{ fontWeight: 'bold', color: '#FF6B35', marginLeft: '20px' }}>
                ${(item.price * item.quantity).toFixed(2)}
              </span>
              <button 
                onClick={() => removeFromCart(item.id)}
                style={{ background: 'red', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px' }}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ))}

      <div className="card">
        <h3>Delivery Information</h3>
        <div className="form-group">
          <label>Delivery Address *</label>
          <input
            type="text"
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
            placeholder="Enter your delivery address"
          />
        </div>
        
        <div className="form-group">
          <label>Phone Number *</label>
          <input
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="Enter your phone number"
          />
        </div>
        
        <div className="form-group">
          <label>Special Instructions (Optional)</label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any special instructions"
          />
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>Total: ${getTotalPrice().toFixed(2)}</h2>
          <button 
            onClick={handleCheckout}
            className="btn btn-primary"
            disabled={loading}
            style={{ padding: '15px 30px', fontSize: '18px' }}
          >
            {loading ? 'Placing Order...' : 'Place Order'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;