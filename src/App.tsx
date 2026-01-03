import { useState } from 'react'
import './App.css'

interface Product {
  id: number
  name: string
  category: string
  brand: string
  rating: number
  image: string
  price: number
  originalPrice?: number
  inStock: boolean
  features: string[]
}

interface CartItem extends Product {
  quantity: number
}

interface ShippingInfo {
  address: string
  city: string
  zipCode: string
  country: string
  method: 'standard' | 'express' | 'overnight'
}

function App() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [favorites, setFavorites] = useState<number[]>([])
  const [showCart, setShowCart] = useState(false)
  const [showShipping, setShowShipping] = useState(false)
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    address: '',
    city: '',
    zipCode: '',
    country: '',
    method: 'standard'
  })

  const products: Product[] = [
    {
      id: 1,
      name: "Logitech G Pro X Superlight",
      category: "Gaming Mouse",
      brand: "Logitech",
      rating: 4.8,
      image: "https://via.placeholder.com/300x250/1a1a2e/eee?text=G+Pro+X",
      price: 149.99,
      originalPrice: 179.99,
      inStock: true,
      features: ["25K DPI", "Wireless", "63g Weight", "RGB"]
    },
    {
      id: 2,
      name: "Corsair K95 RGB Platinum XT",
      category: "Gaming Keyboard",
      brand: "Corsair",
      rating: 4.7,
      image: "https://via.placeholder.com/300x250/16213e/eee?text=K95+RGB",
      price: 199.99,
      inStock: true,
      features: ["Cherry MX Speed", "RGB", "Media Keys", "Macro Keys"]
    },
    {
      id: 3,
      name: "SteelSeries Arctis 7P",
      category: "Gaming Headset",
      brand: "SteelSeries",
      rating: 4.6,
      image: "https://via.placeholder.com/300x250/0f4c75/eee?text=Arctis+7P",
      price: 159.99,
      originalPrice: 189.99,
      inStock: true,
      features: ["Wireless", "24h Battery", "7.1 Surround", "Retractable Mic"]
    },
    {
      id: 4,
      name: "Razer DeathAdder V3",
      category: "Gaming Mouse",
      brand: "Razer",
      rating: 4.5,
      image: "https://via.placeholder.com/300x250/3282b8/eee?text=DeathAdder",
      price: 89.99,
      inStock: true,
      features: ["30K DPI", "Ergonomic", "90h Battery", "HyperSpeed"]
    },
    {
      id: 5,
      name: "HyperX Cloud Alpha",
      category: "Gaming Headset",
      brand: "HyperX",
      rating: 4.4,
      image: "https://via.placeholder.com/300x250/8b5cf6/eee?text=Cloud+Alpha",
      price: 99.99,
      inStock: false,
      features: ["Dual Chamber", "Detachable Mic", "Memory Foam", "50mm Drivers"]
    },
    {
      id: 6,
      name: "Keychron K2 Wireless",
      category: "Gaming Keyboard",
      brand: "Keychron",
      rating: 4.3,
      image: "https://via.placeholder.com/300x250/ef4444/eee?text=K2+Wireless",
      price: 79.99,
      inStock: true,
      features: ["Hot-Swappable", "RGB", "Wireless", "75% Layout"]
    }
  ]

  const suggestions = products.filter(p => p.rating >= 4.5).slice(0, 3)

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCart(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    )
  }

  const toggleFavorite = (productId: number) => {
    setFavorites(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const getShippingCost = () => {
    switch(shippingInfo.method) {
      case 'express': return 15.99
      case 'overnight': return 29.99
      default: return 5.99
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <div className="logo">
            <h1>🎮 GamerHub</h1>
          </div>
          <nav className="nav">
            <a href="#home">Home</a>
            <a href="#products">Products</a>
            <a href="#brands">Brands</a>
            <a href="#deals">Deals</a>
            <a href="#support">Support</a>
          </nav>
          <div className="header-actions">
            <button className="icon-btn" onClick={() => setShowCart(true)}>
              🛒 Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
            </button>
            <button className="icon-btn">
              ❤️ Favorites ({favorites.length})
            </button>
            <button className="btn btn-primary">Login</button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container">
            <div className="hero-content">
              <h1>Level Up Your Gaming Setup</h1>
              <p>Premium gaming peripherals from top brands. Mice, keyboards, headsets and more.</p>
              <button className="btn btn-large btn-primary">Shop Now</button>
            </div>
          </div>
        </section>

        <section className="featured-products">
          <div className="container">
            <h2>Featured Products</h2>
            <div className="products-grid">
              {products.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                    <button
                      className={`favorite-btn ${favorites.includes(product.id) ? 'active' : ''}`}
                      onClick={() => toggleFavorite(product.id)}
                    >
                      ❤️
                    </button>
                    {product.originalPrice && (
                      <div className="sale-badge">SALE</div>
                    )}
                    {!product.inStock && (
                      <div className="out-of-stock">Out of Stock</div>
                    )}
                  </div>
                  <div className="product-info">
                    <div className="product-brand">{product.brand}</div>
                    <h3>{product.name}</h3>
                    <p className="category">{product.category}</p>
                    <div className="features">
                      {product.features.slice(0, 2).map((feature, idx) => (
                        <span key={idx} className="feature-tag">{feature}</span>
                      ))}
                    </div>
                    <div className="product-meta">
                      <span className="rating">⭐ {product.rating}</span>
                      <div className="price-section">
                        {product.originalPrice && (
                          <span className="original-price">${product.originalPrice}</span>
                        )}
                        <span className="price">${product.price}</span>
                      </div>
                    </div>
                    <button
                      className="btn btn-primary add-to-cart"
                      onClick={() => addToCart(product)}
                      disabled={!product.inStock}
                    >
                      {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="suggestions">
          <div className="container">
            <h2>Recommended for You</h2>
            <div className="suggestions-grid">
              {suggestions.map(product => (
                <div key={product.id} className="suggestion-card">
                  <img src={product.image} alt={product.name} />
                  <div className="suggestion-info">
                    <h4>{product.name}</h4>
                    <span className="suggestion-price">${product.price}</span>
                    <button className="btn btn-small btn-secondary" onClick={() => addToCart(product)}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="stats">
          <div className="container">
            <div className="stats-grid">
              <div className="stat-card">
                <h3>1000+</h3>
                <p>Gaming Products</p>
              </div>
              <div className="stat-card">
                <h3>50K+</h3>
                <p>Happy Customers</p>
              </div>
              <div className="stat-card">
                <h3>24/7</h3>
                <p>Customer Support</p>
              </div>
              <div className="stat-card">
                <h3>Fast</h3>
                <p>Free Shipping</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Shopping Cart Modal */}
      {showCart && (
        <div className="modal-overlay" onClick={() => setShowCart(false)}>
          <div className="modal cart-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Shopping Cart</h3>
              <button className="close-btn" onClick={() => setShowCart(false)}>✕</button>
            </div>
            <div className="modal-content">
              {cart.length === 0 ? (
                <p className="empty-cart">Your cart is empty</p>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.map(item => (
                      <div key={item.id} className="cart-item">
                        <img src={item.image} alt={item.name} />
                        <div className="item-info">
                          <h4>{item.name}</h4>
                          <p>${item.price}</p>
                        </div>
                        <div className="quantity-controls">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                        </div>
                        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>🗑️</button>
                      </div>
                    ))}
                  </div>
                  <div className="cart-summary">
                    <div className="summary-line">
                      <span>Subtotal: ${getCartTotal().toFixed(2)}</span>
                    </div>
                    <div className="summary-line">
                      <span>Shipping: ${getShippingCost().toFixed(2)}</span>
                    </div>
                    <div className="summary-line total">
                      <span>Total: ${(getCartTotal() + getShippingCost()).toFixed(2)}</span>
                    </div>
                    <button className="btn btn-primary checkout-btn" onClick={() => {
                      setShowCart(false)
                      setShowShipping(true)
                    }}>
                      Proceed to Checkout
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Shipping Modal */}
      {showShipping && (
        <div className="modal-overlay" onClick={() => setShowShipping(false)}>
          <div className="modal shipping-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Shipping Information</h3>
              <button className="close-btn" onClick={() => setShowShipping(false)}>✕</button>
            </div>
            <div className="modal-content">
              <div className="shipping-form">
                <div className="form-group">
                  <label>Address</label>
                  <input
                    type="text"
                    value={shippingInfo.address}
                    onChange={(e) => setShippingInfo(prev => ({...prev, address: e.target.value}))}
                    placeholder="123 Main Street"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>City</label>
                    <input
                      type="text"
                      value={shippingInfo.city}
                      onChange={(e) => setShippingInfo(prev => ({...prev, city: e.target.value}))}
                      placeholder="New York"
                    />
                  </div>
                  <div className="form-group">
                    <label>ZIP Code</label>
                    <input
                      type="text"
                      value={shippingInfo.zipCode}
                      onChange={(e) => setShippingInfo(prev => ({...prev, zipCode: e.target.value}))}
                      placeholder="10001"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Country</label>
                  <select
                    value={shippingInfo.country}
                    onChange={(e) => setShippingInfo(prev => ({...prev, country: e.target.value}))}
                  >
                    <option value="">Select Country</option>
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="UK">United Kingdom</option>
                    <option value="DE">Germany</option>
                  </select>
                </div>
                <div className="shipping-methods">
                  <h4>Shipping Method</h4>
                  <div className="method-options">
                    <label className="method-option">
                      <input
                        type="radio"
                        value="standard"
                        checked={shippingInfo.method === 'standard'}
                        onChange={(e) => setShippingInfo(prev => ({...prev, method: e.target.value as any}))}
                      />
                      <span>Standard (5-7 days) - $5.99</span>
                    </label>
                    <label className="method-option">
                      <input
                        type="radio"
                        value="express"
                        checked={shippingInfo.method === 'express'}
                        onChange={(e) => setShippingInfo(prev => ({...prev, method: e.target.value as any}))}
                      />
                      <span>Express (2-3 days) - $15.99</span>
                    </label>
                    <label className="method-option">
                      <input
                        type="radio"
                        value="overnight"
                        checked={shippingInfo.method === 'overnight'}
                        onChange={(e) => setShippingInfo(prev => ({...prev, method: e.target.value as any}))}
                      />
                      <span>Overnight (1 day) - $29.99</span>
                    </label>
                  </div>
                </div>
                <button className="btn btn-primary place-order-btn" onClick={() => {
                  alert('Order placed successfully! (This is a mock)')
                  setShowShipping(false)
                  setCart([])
                }}>
                  Place Order - ${(getCartTotal() + getShippingCost()).toFixed(2)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>GamerHub</h4>
              <p>Your ultimate destination for gaming peripherals</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#about">About</a></li>
                <li><a href="#careers">Careers</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Support</h4>
              <ul>
                <li><a href="#help">Help Center</a></li>
                <li><a href="#refunds">Returns</a></li>
                <li><a href="#shipping">Shipping Info</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 GamerHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
