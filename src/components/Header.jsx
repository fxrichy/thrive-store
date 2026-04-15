import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Menu, X } from 'lucide-react'

const Header = ({ cartCount, onCartClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm">
      <div className="max-w-[1800px] mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Left Nav - Desktop */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-xs tracking-[0.2em] text-white/70 hover:text-white transition-colors uppercase">
              Shop
            </Link>
            <a href="#contact" className="text-xs tracking-[0.2em] text-white/70 hover:text-white transition-colors uppercase">
              Contact
            </a>
            <a href="#policies" className="text-xs tracking-[0.2em] text-white/70 hover:text-white transition-colors uppercase">
              Policies
            </a>
          </nav>

          {/* Logo - Center */}
          <Link to="/" className="absolute left-1/2 -translate-x-1/2">
            <span className="text-2xl font-bold tracking-[0.3em] text-white">
              THRIVE BETTER
            </span>
          </Link>

          {/* Right Nav - Desktop */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#wallpapers" className="text-xs tracking-[0.2em] text-white/70 hover:text-white transition-colors uppercase">
              Wallpapers
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-xs tracking-[0.2em] text-white/70 hover:text-white transition-colors uppercase">
              IG
            </a>
            <button
              onClick={onCartClick}
              className="text-xs tracking-[0.2em] text-white/70 hover:text-white transition-colors uppercase flex items-center gap-2"
            >
              <span>[ ${cartCount > 0 ? 'USD' : '0'} ]</span>
              <ShoppingBag size={16} />
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden ml-auto gap-4">
            <button
              onClick={onCartClick}
              className="text-white/70"
            >
              <ShoppingBag size={20} />
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white/70"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/10">
            <nav className="flex flex-col py-6 space-y-4">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-xs tracking-[0.2em] text-white/70 uppercase">
                Shop
              </Link>
              <a href="#contact" className="text-xs tracking-[0.2em] text-white/70 uppercase">
                Contact
              </a>
              <a href="#policies" className="text-xs tracking-[0.2em] text-white/70 uppercase">
                Policies
              </a>
              <a href="#wallpapers" className="text-xs tracking-[0.2em] text-white/70 uppercase">
                Wallpapers
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-xs tracking-[0.2em] text-white/70 uppercase">
                IG
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
