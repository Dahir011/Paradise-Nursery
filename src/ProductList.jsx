import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import { Link } from 'react-router-dom';

const plantsData = [
  {
    category: "Air Purifying Plants",
    plants: [
      { name: "Snake Plant", price: 15, image: "https://images.unsplash.com/photo-1593482892540-90c9c7c3a2d6?w=400&h=400&fit=crop", description: "Produces oxygen at night, perfect for bedrooms." },
      { name: "Spider Plant", price: 12, image: "https://images.unsplash.com/photo-1572688484438-313a56e6dc34?w=400&h=400&fit=crop", description: "Filters formaldehyde and xylene from the air." },
      { name: "Peace Lily", price: 18, image: "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400&h=400&fit=crop", description: "Removes mold spores and purifies indoor air." },
      { name: "Boston Fern", price: 20, image: "https://images.unsplash.com/photo-1597055181300-e3633a917388?w=400&h=400&fit=crop", description: "Acts as a natural humidifier and air purifier." },
      { name: "Rubber Plant", price: 22, image: "https://images.unsplash.com/photo-1635441761262-a4e53e107353?w=400&h=400&fit=crop", description: "Excellent at removing toxins from indoor air." },
      { name: "Aloe Vera", price: 14, image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&h=400&fit=crop", description: "Purifies air and has medicinal properties." },
    ],
  },
  {
    category: "Aromatic & Fragrant Plants",
    plants: [
      { name: "Lavender", price: 16, image: "https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?w=400&h=400&fit=crop", description: "Calming fragrance, promotes relaxation and sleep." },
      { name: "Jasmine", price: 20, image: "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=400&h=400&fit=crop", description: "Sweet-scented blooms, perfect for balconies." },
      { name: "Rosemary", price: 13, image: "https://images.unsplash.com/photo-1515586838455-8f8f940d6853?w=400&h=400&fit=crop", description: "Aromatic herb great for cooking and fragrance." },
      { name: "Mint", price: 10, image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400&h=400&fit=crop", description: "Fresh minty aroma, great in teas and cocktails." },
      { name: "Lemon Balm", price: 14, image: "https://images.unsplash.com/photo-1622467827417-bbe6014d2487?w=400&h=400&fit=crop", description: "Citrusy fragrance that repels insects naturally." },
      { name: "Eucalyptus", price: 25, image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400&h=400&fit=crop", description: "Invigorating scent, great for shower sprays." },
    ],
  },
  {
    category: "Succulents & Cacti",
    plants: [
      { name: "Echeveria", price: 10, image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&h=400&fit=crop", description: "Rosette-shaped succulent in beautiful pastel tones." },
      { name: "Jade Plant", price: 15, image: "https://images.unsplash.com/photo-1509587584298-0f3b3a3a1797?w=400&h=400&fit=crop", description: "Symbol of good luck and prosperity." },
      { name: "Barrel Cactus", price: 18, image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&h=400&fit=crop&q=80", description: "Iconic round cactus, low-maintenance desert beauty." },
      { name: "Zebra Haworthia", price: 12, image: "https://images.unsplash.com/photo-1446071103084-c257b5f70672?w=400&h=400&fit=crop", description: "Compact succulent with striking white stripes." },
      { name: "String of Pearls", price: 20, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=400&fit=crop", description: "Cascading succulent perfect for hanging planters." },
      { name: "Prickly Pear", price: 16, image: "https://images.unsplash.com/photo-1551893478-d726eaf0442c?w=400&h=400&fit=crop", description: "Paddle-shaped cactus with vibrant flowers." },
    ],
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const [addedItems, setAddedItems] = useState({});

  const isItemInCart = (name) => {
    return cartItems.some(item => item.name === name) || addedItems[name];
  };

  const handleAddToCart = (plant) => {
    if (!isItemInCart(plant.name)) {
      dispatch(addItem(plant));
      setAddedItems(prev => ({ ...prev, [plant.name]: true }));
    }
  };

  return (
    <div className="product-list-page">
      {/* Navbar */}
      <nav className="navbar" id="navbar">
        <div className="navbar-brand">
          <img src="/logo.png" alt="Paradise Nursery" className="navbar-logo-img" />
          <span className="navbar-title">Paradise Nursery</span>
        </div>
        <div className="navbar-links">
          <Link to="/" className="nav-link" id="nav-home">🏠 Home</Link>
          <Link to="/products" className="nav-link active" id="nav-plants">🌱 Plants</Link>
          <Link to="/cart" className="nav-link cart-link" id="nav-cart">
            🛒 Cart
            {totalQuantity > 0 && (
              <span className="cart-badge" id="cart-badge">{totalQuantity}</span>
            )}
          </Link>
        </div>
      </nav>

      {/* Header */}
      <header className="product-header">
        <h1>Our Collection</h1>
        <p>Explore our handpicked selection of premium houseplants</p>
      </header>

      {/* Categories */}
      <div className="categories-container">
        {plantsData.map((category, catIndex) => (
          <div key={catIndex} className="category-section" id={`category-${catIndex}`}>
            <h2 className="category-title">
              <span className="category-icon">
                {catIndex === 0 ? '🍃' : catIndex === 1 ? '🌸' : '🌵'}
              </span>
              {category.category}
            </h2>
            <div className="plants-grid">
              {category.plants.map((plant, plantIndex) => (
                <div key={plantIndex} className="plant-card" id={`plant-${catIndex}-${plantIndex}`}>
                  <div className="plant-image-container">
                    <img
                      src={plant.image}
                      alt={plant.name}
                      className="plant-image"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://placehold.co/300x300/2d5a27/ffffff?text=${encodeURIComponent(plant.name)}`;
                      }}
                    />
                  </div>
                  <div className="plant-info">
                    <h3 className="plant-name">{plant.name}</h3>
                    <p className="plant-description">{plant.description}</p>
                    <p className="plant-price">${plant.price}</p>
                    <button
                      className={`add-to-cart-btn ${isItemInCart(plant.name) ? 'added' : ''}`}
                      onClick={() => handleAddToCart(plant)}
                      disabled={isItemInCart(plant.name)}
                      id={`add-btn-${catIndex}-${plantIndex}`}
                    >
                      {isItemInCart(plant.name) ? '✓ Added to Cart' : '🛒 Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
