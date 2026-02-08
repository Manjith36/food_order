import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Profile = () => {
  const { user, logout } = useAuth();
  const { clearCart } = useCart();

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      clearCart();
    }
  };

  return (
    <div className="container">
      <h1>Profile</h1>
      
      <div className="card" style={{ textAlign: 'center' }}>
        <div style={{ 
          width: '80px', 
          height: '80px', 
          borderRadius: '50%', 
          background: '#FF6B35', 
          color: 'white', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          fontSize: '32px', 
          fontWeight: 'bold',
          margin: '0 auto 20px'
        }}>
          {(user?.displayName || user?.email)?.charAt(0)?.toUpperCase() || 'U'}
        </div>
        <h2>{user?.displayName || 'User'}</h2>
        <p style={{ color: '#666' }}>{user?.email}</p>
      </div>

      <div className="card">
        <h3 style={{ color: '#FF6B35', marginBottom: '20px' }}>Account</h3>
        
        <div style={{ padding: '15px 0', borderBottom: '1px solid #eee' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Edit Profile</span>
            <span style={{ color: '#999', fontStyle: 'italic' }}>Coming Soon</span>
          </div>
        </div>
        
        <div style={{ padding: '15px 0', borderBottom: '1px solid #eee' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Delivery Addresses</span>
            <span style={{ color: '#999', fontStyle: 'italic' }}>Coming Soon</span>
          </div>
        </div>
        
        <div style={{ padding: '15px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Payment Methods</span>
            <span style={{ color: '#999', fontStyle: 'italic' }}>Coming Soon</span>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ color: '#FF6B35', marginBottom: '20px' }}>Support</h3>
        
        <div style={{ padding: '15px 0', borderBottom: '1px solid #eee' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Help Center</span>
            <span style={{ color: '#999', fontStyle: 'italic' }}>Coming Soon</span>
          </div>
        </div>
        
        <div style={{ padding: '15px 0', borderBottom: '1px solid #eee' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Contact Us</span>
            <span style={{ color: '#999', fontStyle: 'italic' }}>Coming Soon</span>
          </div>
        </div>
        
        <div style={{ padding: '15px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>About</span>
            <span style={{ color: '#999', fontStyle: 'italic' }}>Coming Soon</span>
          </div>
        </div>
      </div>

      <div className="card">
        <button 
          onClick={handleLogout}
          style={{ 
            width: '100%', 
            padding: '15px', 
            background: '#F44336', 
            color: 'white', 
            border: 'none', 
            borderRadius: '6px', 
            fontSize: '16px', 
            cursor: 'pointer' 
          }}
        >
          Logout
        </button>
      </div>

      <div style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
        <p>Food Order App v1.0.0</p>
      </div>
    </div>
  );
};

export default Profile;