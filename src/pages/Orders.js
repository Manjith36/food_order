import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/authService';

const Orders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadOrders();
    }
  }, [user]);

  const loadOrders = async () => {
    try {
      const userOrders = await orderService.getUserOrders(user.uid);
      setOrders(userOrders);
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toUpperCase()) {
      case 'PENDING': return '#FFA500';
      case 'CONFIRMED': return '#2196F3';
      case 'PREPARING': return '#FF9800';
      case 'READY': return '#4CAF50';
      case 'DELIVERED': return '#8BC34A';
      case 'CANCELLED': return '#F44336';
      default: return '#666';
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Unknown';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (loading) {
    return <div className="loading">Loading orders...</div>;
  }

  return (
    <div className="container">
      <h1>My Orders</h1>
      
      {orders.length === 0 ? (
        <div className="card" style={{ textAlign: 'center' }}>
          <h3>No orders yet</h3>
          <p>Your order history will appear here</p>
        </div>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <h3>Order #{order.id?.substring(0, 8)}</h3>
              <span 
                style={{ 
                  background: getStatusColor(order.status), 
                  color: 'white', 
                  padding: '4px 12px', 
                  borderRadius: '15px',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}
              >
                {order.status || 'PENDING'}
              </span>
            </div>
            
            <p style={{ color: '#666', marginBottom: '15px' }}>
              {formatDate(order.createdAt)}
            </p>

            <div style={{ marginBottom: '15px' }}>
              <h4>Items:</h4>
              {order.items?.map((item, index) => (
                <div key={index} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0' }}>
                  <span>{item.quantity}x {item.name}</span>
                  <span style={{ color: '#FF6B35', fontWeight: 'bold' }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {order.deliveryAddress && (
              <div style={{ marginBottom: '10px' }}>
                <strong>Delivery Address:</strong>
                <p style={{ color: '#666' }}>{order.deliveryAddress}</p>
              </div>
            )}

            {order.notes && (
              <div style={{ marginBottom: '15px' }}>
                <strong>Notes:</strong>
                <p style={{ color: '#666', fontStyle: 'italic' }}>{order.notes}</p>
              </div>
            )}

            <div style={{ borderTop: '1px solid #eee', paddingTop: '10px', textAlign: 'right' }}>
              <h3 style={{ color: '#FF6B35' }}>
                Total: ${order.totalAmount?.toFixed(2)}
              </h3>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;