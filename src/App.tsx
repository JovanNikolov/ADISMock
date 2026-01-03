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

interface PaymentInfo {
  paymentMethod: 'visa' | 'mastercard'
  cardNumber: string
  cardHolder: string
  expiryDate: string
  cvv: string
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
  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>({
    paymentMethod: 'visa',
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: ''
  })

  const products: Product[] = [
    {
      id: 1,
      name: "Logitech G Pro X Superlight",
      category: "Гејмерски глушец",
      brand: "Logitech",
      rating: 4.8,
      image: "https://i.rtings.com/assets/products/L0FFdXlU/logitech-g-pro-x-superlight-2/design-large.jpg?format=auto",
      price: 8999,
      originalPrice: 9999,
      inStock: true,
      features: ["25K DPI", "Безжичен", "63g тежина", "RGB"]
    },
    {
      id: 2,
      name: "Corsair K95 RGB Platinum XT",
      category: "Гејмерска тастатура",
      brand: "Corsair",
      rating: 4.7,
      image: "https://i5.walmartimages.com/seo/CORSAIR-K95-RGB-PLATINUM-XT-Mechanical-Gaming-Keyboard-Backlit-RGB-LED-CHERRY-MX-SPEED-RGB-Silver-Black_f1316ab1-16eb-46eb-95f8-77e67fdb64d3_1.973f2e84063aebe21d5798a8bd5029a3.jpeg",
      price: 11499,
      inStock: true,
      features: ["Cherry MX Speed", "RGB", "Медиа копчиња", "Макро копчиња"]
    },
    {
      id: 3,
      name: "SteelSeries Arctis 7P",
      category: "Гејмерски слушалки",
      brand: "SteelSeries",
      rating: 4.6,
      image: "https://m.media-amazon.com/images/I/71mCQMGaxtL.jpg",
      price: 9599,
      originalPrice: 11599,
      inStock: true,
      features: ["Безжичен", "24ч батерија", "7.1 Surround", "Извлечлив микрофон"]
    },
    {
      id: 4,
      name: "Razer DeathAdder V3",
      category: "Гејмерски глушец",
      brand: "Razer",
      rating: 4.5,
      image: "https://i.rtings.com/assets/products/pE9wZ2xy/razer-deathadder-v3/design-large.jpg?format=auto",
      price: 5499,
      inStock: true,
      features: ["30K DPI", "Ергономски", "90ч батерија", "HyperSpeed"]
    },
    {
      id: 5,
      name: "HyperX Cloud Alpha",
      category: "Гејмерски слушалки",
      brand: "HyperX",
      rating: 4.4,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThW9LEKbsdlpeYUSqXYm9LAmczfLU_ows1ug&s",
      price: 5999,
      inStock: false,
      features: ["Dual Chamber", "Извлечлив микрофон", "Memory Foam", "50mm звучници"]
    },
    {
      id: 6,
      name: "Keychron K2 Wireless",
      category: "Гејмерска тастатура",
      brand: "Keychron",
      rating: 4.3,
      image: "https://keychron.com.es/cdn/shop/products/Keychron-K2-wireless-mechanical-keyboard-for-Mac-Windows-iOS-Gateron-switch-brown-with-type-C-RGB-white-backlight-exclusive-color.jpg?v=1750817613&width=1214",
      price: 6499,
      inStock: true,
      features: ["Hot-Swappable", "RGB", "Безжичен", "75% распоред"]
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
      case 'express': return 199
      case 'overnight': return 399
      default: return 99
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <div className="logo">
            <h1>🎮 Галантерико</h1>
          </div>
          <nav className="nav">
            <a href="#home">Почетна</a>
            <a href="#products">Производи</a>
            <a href="#brands">Брендови</a>
            <a href="#deals">Попусти</a>
            <a href="#support">Поддршка</a>
          </nav>
          <div className="header-actions">
            <button className="icon-btn" onClick={() => setShowCart(true)}>
              🛒 Кошничка ({cart.reduce((sum, item) => sum + item.quantity, 0)})
            </button>
            <button className="icon-btn">
              ❤️ Омилени ({favorites.length})
            </button>
            <button className="btn btn-primary">Најава</button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container">
            <div className="hero-content">
              <h1>Подобри го твојот гејмерски сетап</h1>
              <p>Премиум гејмерска периферија од врвни брендови. Глувчиња, тастатури, слушалки и многу повеќе.</p>
              <button className="btn btn-large btn-primary">Купи сега</button>
            </div>
          </div>
        </section>

        <section className="featured-products">
          <div className="container">
            <h2>Издвоени производи</h2>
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
                      <div className="sale-badge">ПОПУСТ</div>
                    )}
                    {!product.inStock && (
                      <div className="out-of-stock">Нема на залиха</div>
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
                          <span className="original-price">МКД {product.originalPrice}</span>
                        )}
                        <span className="price">МКД {product.price}</span>
                      </div>
                    </div>
                    <button
                      className="btn btn-primary add-to-cart"
                      onClick={() => addToCart(product)}
                      disabled={!product.inStock}
                    >
                      {product.inStock ? 'Додај во кошничка' : 'Нема на залиха'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="suggestions">
          <div className="container">
            <h2>Препорачано за вас</h2>
            <div className="suggestions-grid">
              {suggestions.map(product => (
                <div key={product.id} className="suggestion-card">
                  <img src={product.image} alt={product.name} />
                  <div className="suggestion-info">
                    <h4>{product.name}</h4>
                    <span className="suggestion-price">МКД {product.price}</span>
                    <button className="btn btn-small btn-secondary" onClick={() => addToCart(product)}>
                      Додај во кошничка
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Shopping Cart Modal */}
      {showCart && (
        <div className="modal-overlay" onClick={() => setShowCart(false)}>
          <div className="modal cart-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Кошничка за купување</h3>
              <button className="close-btn" onClick={() => setShowCart(false)}>✕</button>
            </div>
            <div className="modal-content">
              {cart.length === 0 ? (
                <p className="empty-cart">Вашата кошничка е празна</p>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.map(item => (
                      <div key={item.id} className="cart-item">
                        <img src={item.image} alt={item.name} />
                        <div className="item-info">
                          <h4>{item.name}</h4>
                          <p>МКД {item.price}</p>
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
                      <span>Меѓузбир: МКД {getCartTotal()}</span>
                    </div>
                    <div className="summary-line">
                      <span>Достава: МКД {getShippingCost()}</span>
                    </div>
                    <div className="summary-line total">
                      <span>Вкупно: МКД {(getCartTotal() + getShippingCost())}</span>
                    </div>
                    <button className="btn btn-primary checkout-btn" onClick={() => {
                      setShowCart(false)
                      setShowShipping(true)
                    }}>
                      Продолжи кон наплата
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
              <h3>Информации за достава</h3>
              <button className="close-btn" onClick={() => setShowShipping(false)}>✕</button>
            </div>
            <div className="modal-content">
              <div className="shipping-form">
                <div className="form-group">
                  <label>Адреса</label>
                  <input
                    type="text"
                    value={shippingInfo.address}
                    onChange={(e) => setShippingInfo(prev => ({...prev, address: e.target.value}))}
                    placeholder="Илинденска 123"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Град</label>
                    <input
                      type="text"
                      value={shippingInfo.city}
                      onChange={(e) => setShippingInfo(prev => ({...prev, city: e.target.value}))}
                      placeholder="Скопје"
                    />
                  </div>
                  <div className="form-group">
                    <label>Поштенски број</label>
                    <input
                      type="text"
                      value={shippingInfo.zipCode}
                      onChange={(e) => setShippingInfo(prev => ({...prev, zipCode: e.target.value}))}
                      placeholder="1000"
                    />
                  </div>
                </div>
                <div className="shipping-methods">
                  <h4>Метод на достава</h4>
                  <div className="method-options">
                    <label className="method-option">
                      <input
                        type="radio"
                        value="standard"
                        checked={shippingInfo.method === 'standard'}
                        onChange={(e) => setShippingInfo(prev => ({...prev, method: e.target.value as any}))}
                      />
                      <span>Стандардна (5-7 дена) - МКД 99</span>
                    </label>
                    <label className="method-option">
                      <input
                        type="radio"
                        value="express"
                        checked={shippingInfo.method === 'express'}
                        onChange={(e) => setShippingInfo(prev => ({...prev, method: e.target.value as any}))}
                      />
                      <span>Експресна (2-3 дена) - МКД 199</span>
                    </label>
                    <label className="method-option">
                      <input
                        type="radio"
                        value="overnight"
                        checked={shippingInfo.method === 'overnight'}
                        onChange={(e) => setShippingInfo(prev => ({...prev, method: e.target.value as any}))}
                      />
                      <span>Преку ноќ (1 ден) - МКД 399</span>
                    </label>
                  </div>
                </div>

                <div className="payment-section">
                  <h4>Метод на плаќање</h4>
                  <div className="payment-methods">
                    <label className="payment-method-option">
                      <input
                        type="radio"
                        value="visa"
                        checked={paymentInfo.paymentMethod === 'visa'}
                        onChange={(e) => setPaymentInfo(prev => ({...prev, paymentMethod: e.target.value as any}))}
                      />
                      <span className="payment-logo">💳 Visa</span>
                    </label>
                    <label className="payment-method-option">
                      <input
                        type="radio"
                        value="mastercard"
                        checked={paymentInfo.paymentMethod === 'mastercard'}
                        onChange={(e) => setPaymentInfo(prev => ({...prev, paymentMethod: e.target.value as any}))}
                      />
                      <span className="payment-logo">💳 Mastercard</span>
                    </label>
                  </div>

                  <div className="form-group">
                    <label>Број на картичка</label>
                    <input
                      type="text"
                      value={paymentInfo.cardNumber}
                      onChange={(e) => setPaymentInfo(prev => ({...prev, cardNumber: e.target.value}))}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                    />
                  </div>

                  <div className="form-group">
                    <label>Име на сопственикот</label>
                    <input
                      type="text"
                      value={paymentInfo.cardHolder}
                      onChange={(e) => setPaymentInfo(prev => ({...prev, cardHolder: e.target.value}))}
                      placeholder="Петар Петровски"
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Датум на истекување</label>
                      <input
                        type="text"
                        value={paymentInfo.expiryDate}
                        onChange={(e) => setPaymentInfo(prev => ({...prev, expiryDate: e.target.value}))}
                        placeholder="ММ/ГГ"
                        maxLength={5}
                      />
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <input
                        type="text"
                        value={paymentInfo.cvv}
                        onChange={(e) => setPaymentInfo(prev => ({...prev, cvv: e.target.value}))}
                        placeholder="123"
                        maxLength={3}
                      />
                    </div>
                  </div>
                </div>

                <button className="btn btn-primary place-order-btn" onClick={() => {
                  alert('Нарачката е успешно поставена! (Ова е примерок)')
                  setShowShipping(false)
                  setCart([])
                }}>
                  Постави нарачка - МКД {(getCartTotal() + getShippingCost())}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
