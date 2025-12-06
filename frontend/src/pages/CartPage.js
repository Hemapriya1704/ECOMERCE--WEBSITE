import React from 'react';

const CartPage = ({ cartItems, removeFromCart, placeOrder }) => {
  const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        <>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {cartItems.map((item, index) => (
              <li
                key={index}
                style={{
                  marginBottom: '15px',
                  padding: '10px',
                  border: '1px solid #ccc',
                  borderRadius: '6px',
                  backgroundColor: '#fff',
                  boxShadow: '0 1px 4px rgba(0, 0, 0, 0.1)',
                }}
              >
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <strong>₹ {item.price}</strong>
                <br />
                <button
                  onClick={() => removeFromCart(index)}
                  style={{
                    marginTop: '8px',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    padding: '6px 12px',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <h3>Total: ₹ {totalPrice}</h3>

          <button
            onClick={placeOrder}
            style={{
              marginTop: '10px',
              backgroundColor: '#28a745',
              color: 'white',
              padding: '10px 16px',
              border: 'none',
              borderRadius: '5px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            Place Order (Cash on Delivery)
          </button>
        </>
      )}
    </div>
  );
};

export default CartPage;