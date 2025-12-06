import React from 'react';

const OrdersPage = () => {
  const orders = [
    {
      id: 'ORD123456',
      product: 'Wireless Mouse',
      price: 799,
      status: 'Delivered',
      date: '2025-06-24',
    },
    {
      id: 'ORD123457',
      product: 'Bluetooth Headphones',
      price: 1999,
      status: 'Shipped',
      date: '2025-06-23',
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2>Your Orders</h2>
      {orders.map((order) => (
        <div
          key={order.id}
          style={{
            border: '1px solid #ccc',
            padding: '10px',
            marginBottom: '10px',
            borderRadius: '5px',
            backgroundColor: '#f9f9f9',
          }}
        >
          <h3>Order ID: {order.id}</h3>
          <p>Product: {order.product}</p>
          <p>Price: ₹{order.price}</p>
          <p>Status: {order.status}</p>
          <p>Date: {order.date}</p>
        </div>
      ))}
    </div>
  );
};

export default OrdersPage;