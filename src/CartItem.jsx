import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, incrementItem, decrementItem } from './CartSlice';
import { Link } from 'react-router-dom';

function CartItem() {
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const dispatch = useDispatch();
  const [showCheckoutMessage, setShowCheckoutMessage] = useState(false);

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleIncrement = (name) => {
    dispatch(incrementItem(name));
  };

  const handleDecrement = (name) => {
    dispatch(decrementItem(name));
  };

  const handleRemove = (name) => {
    dispatch(removeItem(name));
  };

  const handleCheckout = () => {
    setShowCheckoutMessage(true);
    setTimeout(() => setShowCheckoutMessage(false), 3000);
  };

  return (
    <div className="cart-page">
      {/* Navbar */}
      <nav className="navbar" id="cart-navbar">
        <div className="navbar-brand">
          <img src="/logo.png" alt="Paradise Nursery" className="navbar-logo-img" />
          <span className="navbar-title">Paradise Nursery</span>
        </div>
        <div className="navbar-links">
          <Link to="/" className="nav-link" id="cart-nav-home">🏠 Home</Link>
          <Link to="/products" className="nav-link" id="cart-nav-plants">🌱 Plants</Link>
          <Link to="/cart" className="nav-link active cart-link" id="cart-nav-cart">
            🛒 Cart
            {totalQuantity > 0 && (
              <span className="cart-badge">{totalQuantity}</span>
            )}
          </Link>
        </div>
      </nav>

      {/* Cart Header */}
      <header className="cart-header">
        <h1>🛒 Your Shopping Cart</h1>
        <p>Review your selections and proceed to checkout</p>
      </header>

      {/* Checkout Message */}
      {showCheckoutMessage && (
        <div className="checkout-message" id="checkout-message">
          <span>🚧</span> Coming Soon! Checkout functionality will be available shortly.
        </div>
      )}

      {cartItems.length === 0 ? (
        <div className="empty-cart" id="empty-cart">
          <div className="empty-cart-icon">🌱</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any plants yet. Start shopping to fill your cart with green goodness!</p>
          <Link to="/products" className="continue-shopping-btn" id="continue-shopping-empty">
            🌿 Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-content">
          {/* Total Amount Header */}
          <div className="cart-total-header" id="cart-total-header">
            <div className="total-info">
              <h2>Total Cart Amount: <span className="total-price">${totalAmount.toFixed(2)}</span></h2>
              <p className="total-items">{totalQuantity} item{totalQuantity !== 1 ? 's' : ''} in your cart</p>
            </div>
            <div className="cart-actions-top">
              <button className="checkout-btn" onClick={handleCheckout} id="checkout-btn">
                💳 Checkout
              </button>
              <Link to="/products" className="continue-shopping-btn" id="continue-shopping-btn">
                🌿 Continue Shopping
              </Link>
            </div>
          </div>

          {/* Cart Items */}
          <div className="cart-items-list" id="cart-items-list">
            {cartItems.map((item, index) => (
              <div key={index} className="cart-item-card" id={`cart-item-${index}`}>
                <div className="cart-item-image-container">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-image"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://placehold.co/120x120/2d5a27/ffffff?text=${encodeURIComponent(item.name)}`;
                    }}
                  />
                </div>
                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-unit-price">Unit Price: ${item.price}</p>
                  <p className="cart-item-total-cost">
                    Total: <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                  </p>
                </div>
                <div className="cart-item-controls">
                  <div className="quantity-controls">
                    <button
                      className="qty-btn decrease"
                      onClick={() => handleDecrement(item.name)}
                      id={`decrease-${index}`}
                    >
                      −
                    </button>
                    <span className="qty-display" id={`qty-${index}`}>{item.quantity}</span>
                    <button
                      className="qty-btn increase"
                      onClick={() => handleIncrement(item.name)}
                      id={`increase-${index}`}
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="delete-btn"
                    onClick={() => handleRemove(item.name)}
                    id={`delete-${index}`}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default CartItem;
