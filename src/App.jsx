import { useState, useCallback } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './components/HomePage'
import ProductGrid from './components/ProductGrid'
import ProductDetail from './components/ProductDetail'
import Cart from './components/Cart'
import Footer from './components/Footer'
import SearchOverlay from './components/SearchOverlay'
import ImageSearch from './components/ImageSearch'
import CookieConsent from './components/CookieConsent'

function App() {
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isImageSearchOpen, setIsImageSearchOpen] = useState(false)
  const [searchHistory, setSearchHistory] = useState(() => {
    const saved = localStorage.getItem('shopthiva_search_history')
    return saved ? JSON.parse(saved) : []
  })

  const saveSearchHistory = useCallback((history) => {
    setSearchHistory(history)
    localStorage.setItem('shopthiva_search_history', JSON.stringify(history))
  }, [])

  const addToCart = (product, size, color) => {
    const cartItem = {
      id: `${product.id}-${size}-${color}`,
      productId: product.id,
      name: product.name,
      price: product.discount 
        ? (product.price * (100 - product.discount)) / 100 
        : product.price,
      originalPrice: product.price,
      size,
      color,
      image: product.image,
      quantity: 1,
    }
    
    setCart(prev => {
      const existing = prev.find(item => item.id === cartItem.id)
      if (existing) {
        return prev.map(item => 
          item.id === cartItem.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, cartItem]
    })
    setIsCartOpen(true)
  }

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id))
  }

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) {
      removeFromCart(id)
      return
    }
    setCart(prev => 
      prev.map(item => 
        item.id === id ? { ...item, quantity } : item
      )
    )
  }

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <Router>
      <div className="min-h-screen bg-white text-gray-900">
        <Header 
          cartCount={cartCount} 
          onCartClick={() => setIsCartOpen(true)}
          onSearchOpen={() => setIsSearchOpen(true)}
          isSearchOpen={isSearchOpen}
          onSearchClose={() => setIsSearchOpen(false)}
          searchHistory={searchHistory}
          onClearHistory={() => saveSearchHistory([])}
          onImageSearchOpen={() => setIsImageSearchOpen(true)}
        />
        
        <SearchOverlay
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          searchHistory={searchHistory}
          onClearHistory={() => saveSearchHistory([])}
        />

        <ImageSearch
          isOpen={isImageSearchOpen}
          onClose={() => setIsImageSearchOpen(false)}
        />
        
        <Cart 
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cart={cart}
          onRemove={removeFromCart}
          onUpdateQuantity={updateQuantity}
          total={cartTotal}
        />
        
        <main className="pt-14">
          <Routes>
            <Route path="/" element={<HomePage onAddToCart={addToCart} />} />
            <Route path="/shop" element={<ProductGrid />} />
            <Route path="/category/:slug" element={<ProductGrid />} />
            <Route path="/product/:id" element={
              <ProductDetail 
                onAddToCart={addToCart} 
              />
            } />
          </Routes>
        </main>
        
        <Footer />
        <CookieConsent />
      </div>
    </Router>
  )
}

export default App
