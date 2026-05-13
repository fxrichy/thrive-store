import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronDown, SlidersHorizontal, Star, Heart, ShoppingBag } from 'lucide-react'
import { products, categories, getProductsByCategory } from '../data/products'

const ProductGrid = () => {
  const { slug } = useParams()
  const [sortBy, setSortBy] = useState('popular')
  const [showSort, setShowSort] = useState(false)
  
  const category = categories.find(c => c.slug === slug)
  const displayProducts = slug 
    ? getProductsByCategory(slug) 
    : products

  const sorted = [...displayProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price
    if (sortBy === 'price-high') return b.price - a.price
    if (sortBy === 'newest') return b.id.localeCompare(a.id)
    return b.reviews - a.reviews // popular
  })

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Category Header */}
      <div className="px-4 py-3 border-b border-gray-100">
        <h1 className="text-lg font-bold text-gray-900">
          {category ? category.name : 'All Products'}
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">{sorted.length} items</p>
      </div>

      {/* Filters Bar */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-gray-100">
        <button
          onClick={() => setShowSort(!showSort)}
          className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 rounded-full text-xs font-medium text-gray-700"
        >
          <SlidersHorizontal size={12} />
          Sort
          <ChevronDown size={12} />
        </button>
        
        <div className="flex-1 flex gap-2 overflow-x-auto scrollbar-hide">
          <Link 
            to="/shop" 
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium ${
              !slug ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700'
            }`}
          >
            All
          </Link>
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium ${
                slug === cat.slug ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Sort Dropdown */}
      {showSort && (
        <div className="absolute z-30 bg-white shadow-lg rounded-lg mx-4 mt-1 overflow-hidden border border-gray-100">
          {[
            { value: 'popular', label: 'Most Popular' },
            { value: 'newest', label: 'Newest' },
            { value: 'price-low', label: 'Price: Low to High' },
            { value: 'price-high', label: 'Price: High to Low' },
          ].map(option => (
            <button
              key={option.value}
              onClick={() => { setSortBy(option.value); setShowSort(false) }}
              className={`block w-full text-left px-4 py-2.5 text-sm ${
                sortBy === option.value ? 'bg-gray-100 font-medium' : 'hover:bg-gray-50'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}

      {/* Product Grid - SHEIN Style 2-Column */}
      <div className="p-2 grid grid-cols-2 gap-x-2 gap-y-3">
        {sorted.map(product => {
          const discountedPrice = product.discount
            ? (product.price * (100 - product.discount)) / 100
            : product.price

          return (
            <Link 
              key={product.id} 
              to={`/product/${product.id}`}
              className="group block"
            >
              <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-gray-100 mb-1.5">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                
                {product.discount > 0 && (
                  <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                    -{product.discount}%
                  </div>
                )}
                
                {product.soldOut && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="text-xs font-bold text-white">SOLD OUT</span>
                  </div>
                )}

                <button className="absolute bottom-2 right-2 w-7 h-7 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ShoppingBag size={13} className="text-gray-800" />
                </button>
              </div>
              
              <div className="px-0.5">
                <p className="text-xs font-medium text-gray-800 leading-tight line-clamp-2">
                  {product.name}
                </p>
                <div className="flex items-center gap-1 mt-0.5">
                  <Star size={10} className="text-amber-400 fill-amber-400" />
                  <span className="text-[10px] text-gray-500">{product.rating}</span>
                  <span className="text-[10px] text-gray-400">({product.reviews})</span>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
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
        })}
      </div>
    </div>
  )
}

export default ProductGrid
