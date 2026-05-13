import { Instagram, Mail, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 py-8 px-4">
      {/* Newsletter */}
      <div className="mb-6">
        <h3 className="text-sm font-bold text-gray-900 mb-2">Join the Movement</h3>
        <p className="text-xs text-gray-500 mb-3">Be the first to know about drops, exclusives, and member-only deals.</p>
        <div className="flex gap-2">
          <input 
            type="email" 
            placeholder="Your email"
            className="flex-1 px-3 py-2.5 bg-white border border-gray-200 rounded-lg text-sm outline-none focus:border-gray-400"
          />
          <button className="px-4 py-2.5 bg-gray-900 text-white text-xs font-bold rounded-lg whitespace-nowrap">
            Subscribe
          </button>
        </div>
      </div>

      {/* Links Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <h4 className="text-xs font-bold text-gray-900 mb-2 uppercase tracking-wider">Shop</h4>
          <div className="space-y-1.5">
            <Link to="/category/women" className="block text-xs text-gray-500 hover:text-gray-900">Women</Link>
            <Link to="/category/men" className="block text-xs text-gray-500 hover:text-gray-900">Men</Link>
            <Link to="/category/kids" className="block text-xs text-gray-500 hover:text-gray-900">Kids</Link>
            <Link to="/category/everyday-living" className="block text-xs text-gray-500 hover:text-gray-900">Everyday Living</Link>
            <Link to="/shop" className="block text-xs text-gray-500 hover:text-gray-900">Shop All</Link>
          </div>
        </div>
        <div>
          <h4 className="text-xs font-bold text-gray-900 mb-2 uppercase tracking-wider">Help</h4>
          <div className="space-y-1.5">
            <a href="#" className="block text-xs text-gray-500 hover:text-gray-900">Shipping & Returns</a>
            <a href="#" className="block text-xs text-gray-500 hover:text-gray-900">Privacy Policy</a>
            <a href="#" className="block text-xs text-gray-500 hover:text-gray-900">Terms of Service</a>
            <a href="#" className="block text-xs text-gray-500 hover:text-gray-900">Contact Us</a>
          </div>
        </div>
      </div>

      {/* Social */}
      <div className="flex items-center gap-4 mb-4">
        <a href="https://instagram.com/thrivebetterliving" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-500 hover:text-gray-900">Instagram</a>
        <a href="https://tiktok.com/@thrive_better" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-500 hover:text-gray-900">TikTok</a>
        <a href="https://x.com/thrive_better" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-500 hover:text-gray-900">X</a>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-200 pt-4 flex items-center justify-between">
        <p className="text-[10px] text-gray-400">© 2026 Shopthiva. All rights reserved.</p>
        <div className="flex items-center gap-1 text-[10px] text-gray-400">
          <span>SECURE PAYMENT</span>
          <span className="text-gray-300">•</span>
          <span>Visa</span>
          <span>MC</span>
          <span>Stripe</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
