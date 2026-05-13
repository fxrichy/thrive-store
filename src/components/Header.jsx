import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, ArrowLeft, Camera, Search, X, Home, LayoutGrid, User, ScanLine } from 'lucide-react'

const Header = ({ cartCount, onCartClick, onSearchOpen, isSearchOpen, onSearchClose, searchHistory, onClearHistory, onImageSearchOpen }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const searchInputRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus()
    }
  }, [isSearchOpen])

  return (
    <>
      {/* Main Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled || isSearchOpen ? 'bg-white shadow-sm' : 'bg-white'
        }`}
      >
        {/* Top bar - search mode */}
        {isSearchOpen ? (
          <div className="px-3 py-2.5 flex items-center gap-2">
            <button 
              onClick={onSearchClose}
              className="flex-shrink-0 p-1.5 -ml-1"
            >
              <ArrowLeft size={22} className="text-gray-800" />
            </button>
            
            <div className="flex-1 flex items-center bg-gray-100 rounded-full px-3 py-2 gap-2">
              <Search size={18} className="text-gray-400 flex-shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search products..."
                className="flex-1 bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none min-w-0"
                autoComplete="off"
              />
              <button 
                onClick={onImageSearchOpen}
                className="p-1 flex-shrink-0"
              >
                <Camera size={20} className="text-gray-500" />
              </button>
              {searchHistory.length > 0 && (
                <button 
                  onClick={onClearHistory}
                  className="p-1 flex-shrink-0"
                >
                  <X size={16} className="text-gray-400" />
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Normal Header */
          <div className="px-3 py-2.5 flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0">
              <span className="text-lg font-bold tracking-tight text-gray-900">
                SHOPTHIVA
              </span>
            </Link>
            
            {/* Search Bar (AliExpress style) */}
            <div 
              onClick={onSearchOpen}
              className="flex-1 mx-3 flex items-center bg-gray-100 rounded-full px-3 py-2 gap-2 cursor-pointer hover:bg-gray-200 transition-colors"
            >
              <Search size={16} className="text-gray-400 flex-shrink-0" />
              <span className="flex-1 text-sm text-gray-400 truncate">
                Search products...
              </span>
              <Camera size={18} className="text-gray-400 flex-shrink-0" />
            </div>
            
            {/* Cart */}
            <button
              onClick={onCartClick}
              className="flex-shrink-0 relative p-1.5"
            >
              <ShoppingBag size={22} className="text-gray-800" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </button>
          </div>
        )}
      </header>

      {/* Bottom Navigation Bar (Mobile App Style) */}
      {!isSearchOpen && (
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 md:hidden">
          <div className="flex items-center justify-around py-1">
            <Link to="/" className="flex flex-col items-center gap-0.5 py-1.5 px-4">
              <Home size={20} className="text-gray-900" />
              <span className="text-[10px] text-gray-900 font-medium">Home</span>
            </Link>
            <button 
              onClick={onSearchOpen}
              className="flex flex-col items-center gap-0.5 py-1.5 px-4"
            >
              <Search size={20} className="text-gray-500" />
              <span className="text-[10px] text-gray-500">Search</span>
            </button>
            <button
              onClick={onImageSearchOpen}
              className="flex flex-col items-center gap-0.5 py-1.5 px-4"
            >
              <ScanLine size={20} className="text-gray-500" />
              <span className="text-[10px] text-gray-500">Image</span>
            </button>
            <Link to="/" className="flex flex-col items-center gap-0.5 py-1.5 px-4">
              <LayoutGrid size={20} className="text-gray-500" />
              <span className="text-[10px] text-gray-500">Categories</span>
            </Link>
            <Link to="/" className="flex flex-col items-center gap-0.5 py-1.5 px-4">
              <User size={20} className="text-gray-500" />
              <span className="text-[10px] text-gray-500">Me</span>
            </Link>
          </div>
          {/* Safe area padding */}
          <div className="h-safe-area-inset-bottom bg-white" />
        </nav>
      )}
    </>
  )
}

export default Header
