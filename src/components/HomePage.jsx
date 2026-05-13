import { Link } from 'react-router-dom'
import { ShoppingBag, Heart, Star, TrendingUp, Zap, ChevronRight, Percent } from 'lucide-react'
import { products, categories, getTrendingProducts, getDiscountedProducts } from '../data/products'

const HomePage = ({ onAddToCart }) => {
  const trending = getTrendingProducts()
  const discounted = getDiscountedProducts()

  return (
    <div className="pb-20 md:pb-0">
      {/* Flash Sale Banner */}
      <div className="bg-red-500 text-white px-3 py-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Zap size={14} className="fill-white" />
          <span className="text-xs font-bold">FLASH SALE</span>
        </div>
        <span className="text-[10px]">Up to 50% off • Ends soon</span>
        <ChevronRight size={14} />
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 px-3 py-3 overflow-x-auto scrollbar-hide">
        {categories.map(cat => (
          <Link
            key={cat.id}
            to={`/category/${cat.slug}`}
            className="flex-shrink-0 px-4 py-2 bg-gray-100 rounded-full text-xs font-medium text-gray-800 whitespace-nowrap hover:bg-gray-200 transition-colors"
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {/* Hero Banner */}
      <div className="px-3 mb-4">
        <div className="relative rounded-xl overflow-hidden aspect-[16/9] bg-gray-900">
          <img
            src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&q=80"
            alt="SHOPTHIVA Collection"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <h1 className="text-2xl font-bold text-white mb-1">WEAR YOUR AMBITION</h1>
            <p className="text-xs text-white/80 mb-3">Bold design, effortless style</p>
            <Link
              to="/shop"
              className="inline-block bg-white text-black text-xs font-bold px-5 py-2.5 rounded-full"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>

      {/* Promo Banners (SHEIN style mini tiles) */}
      <div className="grid grid-cols-2 gap-2 px-3 mb-4">
        <div className="bg-gray-900 rounded-xl p-3 text-white">
          <p className="text-[10px] text-white/60 uppercase tracking-wider">New Arrivals</p>
          <p className="text-sm font-bold mt-1">NEW SEASON DROP</p>
          <p className="text-[10px] text-white/70 mt-0.5">Fresh styles just landed</p>
        </div>
        <div className="bg-red-500 rounded-xl p-3 text-white">
          <div className="flex items-center gap-1">
            <Percent size={12} />
            <p className="text-[10px] uppercase tracking-wider">Limited Time</p>
          </div>
          <p className="text-sm font-bold mt-1">EXTRA 20% OFF</p>
          <p className="text-[10px] text-white/80 mt-0.5">Code: THIVA20</p>
        </div>
      </div>

      {/* Trending Section */}
      <div className="px-3 mb-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <TrendingUp size={16} className="text-red-500" />
            <h2 className="text-sm font-bold text-gray-900">Trending Now</h2>
          </div>
          <Link to="/shop" className="text-xs text-gray-500 flex items-center gap-0.5">
            View All <ChevronRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-2 gap-y-3">
          {trending.slice(0, 6).map(product => (
            <ProductTile key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Category Section */}
      <div className="px-3 mb-4">
        <h2 className="text-sm font-bold text-gray-900 mb-3">Shop by Category</h2>
        <div className="grid grid-cols-2 gap-2">
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className="relative rounded-xl overflow-hidden aspect-[4/3] bg-gray-200"
            >
              <img
                src={getCategoryImage(cat.id)}
                alt={cat.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute bottom-3 left-3">
                <p className="text-sm font-bold text-white">{cat.name}</p>
                <p className="text-[10px] text-white/80">Explore →</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Discounted / Sale Section */}
      {discounted.length > 0 && (
        <div className="px-3 mb-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <Percent size={16} className="text-red-500" />
              <h2 className="text-sm font-bold text-gray-900">On Sale</h2>
            </div>
            <Link to="/shop" className="text-xs text-gray-500 flex items-center gap-0.5">
              View All <ChevronRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-2 gap-y-3">
            {discounted.slice(0, 4).map(product => (
              <ProductTile key={product.id} product={product} showDiscount />
            ))}
          </div>
        </div>
      )}

      {/* Best Sellers Grid (Full product wall like SHEIN) */}
      <div className="px-3 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-gray-900">Best Sellers</h2>
          <Link to="/shop" className="text-xs text-gray-500 flex items-center gap-0.5">
            View All <ChevronRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-2 gap-y-3">
          {products
            .sort((a, b) => b.reviews - a.reviews)
            .slice(0, 10)
            .map(product => (
              <ProductTile key={product.id} product={product} />
            ))}
        </div>
      </div>

      {/* Free Shipping Banner */}
      <div className="mx-3 mb-4 bg-gray-50 rounded-xl p-4 border border-gray-100">
        <div className="flex items-center justify-center gap-6">
          <div className="text-center">
            <ShoppingBag size={18} className="mx-auto text-gray-800 mb-1" />
            <p className="text-[10px] font-semibold text-gray-800">Free Shipping</p>
            <p className="text-[9px] text-gray-500">Orders over £50</p>
          </div>
          <div className="w-px h-8 bg-gray-200" />
          <div className="text-center">
            <Zap size={18} className="mx-auto text-gray-800 mb-1" />
            <p className="text-[10px] font-semibold text-gray-800">Fast Delivery</p>
            <p className="text-[9px] text-gray-500">2-4 business days</p>
          </div>
          <div className="w-px h-8 bg-gray-200" />
          <div className="text-center">
            <Heart size={18} className="mx-auto text-gray-800 mb-1" />
            <p className="text-[10px] font-semibold text-gray-800">Easy Returns</p>
            <p className="text-[9px] text-gray-500">30-day policy</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// Product Tile - SHEIN Style
const ProductTile = ({ product, showDiscount }) => {
  const discountedPrice = product.discount
    ? (product.price * (100 - product.discount)) / 100
    : product.price

  return (
    <Link to={`/product/${product.id}`} className="group block">
      {/* Image Container */}
      <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-gray-100 mb-1.5">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        
        {/* Discount Badge */}
        {showDiscount && product.discount > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
            -{product.discount}%
          </div>
        )}
        
        {/* Sold Out */}
        {product.soldOut && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-xs font-bold text-white tracking-wider">SOLD OUT</span>
          </div>
        )}

        {/* Quick Add Button (desktop only) */}
        <button className="absolute bottom-2 right-2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
          <ShoppingBag size={14} className="text-gray-800" />
        </button>
      </div>
      
      {/* Info */}
      <div className="space-y-0.5">
        <p className="text-xs font-medium text-gray-800 leading-tight line-clamp-2">
          {product.name}
        </p>
        
        {/* Rating */}
        <div className="flex items-center gap-1">
          <Star size={10} className="text-amber-400 fill-amber-400" />
          <span className="text-[10px] text-gray-500">{product.rating}</span>
          <span className="text-[10px] text-gray-400">({product.reviews})</span>
        </div>
        
        {/* Price */}
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-bold text-gray-900">
            £{discountedPrice.toFixed(2)}
          </span>
          {product.discount > 0 && (
            <span className="text-[10px] text-gray-400 line-through">
              £{product.price.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}

function getCategoryImage(catId) {
  const images = {
    women: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=80',
    men: 'https://images.unsplash.com/photo-1488161628813-04466f0016e4?w=400&q=80',
    kids: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&q=80',
    living: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80',
  }
  return images[catId] || images.women
}

export default HomePage
