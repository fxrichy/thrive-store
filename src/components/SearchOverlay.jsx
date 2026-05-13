import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Clock, TrendingUp, Camera, X, Star } from 'lucide-react'
import { getTrendingProducts, searchProducts } from '../data/products'

const SearchOverlay = ({ isOpen, onClose, searchHistory, onClearHistory }) => {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [showResults, setShowResults] = useState(false)
  const trendingProducts = getTrendingProducts()

  useEffect(() => {
    if (query.trim().length > 0) {
      const found = searchProducts(query)
      setResults(found.slice(0, 10))
      setShowResults(true)
    } else {
      setResults([])
      setShowResults(false)
    }
  }, [query])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-40 bg-white pt-14">
      <div className="h-full overflow-y-auto">
        
        {/* Search Input Area (already in header, this is the content below) */}
        
        {!showResults && (
          <>
            {/* Search History */}
            {searchHistory.length > 0 && (
              <div className="px-4 py-3">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-gray-800">Recent Searches</h3>
                  <button 
                    onClick={onClearHistory}
                    className="text-xs text-red-500"
                  >
                    Clear
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {searchHistory.map((term, i) => (
                    <button
                      key={i}
                      onClick={() => setQuery(term)}
                      className="flex items-center gap-1.5 bg-gray-100 rounded-full px-3 py-1.5 text-xs text-gray-700"
                    >
                      <Clock size={12} className="text-gray-400" />
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Trending / Popular Products */}
            <div className="px-4 py-3">
              <div className="flex items-center gap-1.5 mb-3">
                <TrendingUp size={16} className="text-red-500" />
                <h3 className="text-sm font-semibold text-gray-800">Popular Right Now</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-x-3 gap-y-4">
                {trendingProducts.map(product => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    onClick={onClose}
                    className="flex gap-3 items-start"
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-gray-800 truncate">
                        {product.name}
                      </p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star size={10} className="text-amber-400 fill-amber-400" />
                        <span className="text-[10px] text-gray-500">{product.rating}</span>
                      </div>
                      <p className="text-xs font-semibold text-gray-900 mt-0.5">
                        {product.discount ? (
                          <>
                            <span className="text-red-500">£{((product.price * (100 - product.discount)) / 100).toFixed(2)}</span>
                            <span className="text-gray-400 line-through ml-1 text-[10px]">£{product.price.toFixed(2)}</span>
                          </>
                        ) : (
                          <span>£{product.price.toFixed(2)}</span>
                        )}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Image Search Banner */}
            <div className="px-4 py-3">
              <div className="bg-gradient-to-r from-gray-900 to-gray-700 rounded-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Camera size={20} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white">Search by Image</p>
                  <p className="text-xs text-white/70">Find similar items instantly</p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Live Search Results */}
        {showResults && (
          <div className="px-4 py-3">
            {results.length > 0 ? (
              <>
                <p className="text-xs text-gray-500 mb-3">{results.length} results for "{query}"</p>
                <div className="grid grid-cols-2 gap-x-3 gap-y-4">
                  {results.map(product => (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      onClick={onClose}
                      className="flex gap-3 items-start"
                    >
                      <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-gray-800 truncate">{product.name}</p>
                        <div className="flex items-center gap-1 mt-0.5">
                          <Star size={10} className="text-amber-400 fill-amber-400" />
                          <span className="text-[10px] text-gray-500">{product.rating}</span>
                        </div>
                        <p className="text-xs font-semibold text-gray-900 mt-0.5">
                          {product.discount ? (
                            <>
                              <span className="text-red-500">£{((product.price * (100 - product.discount)) / 100).toFixed(2)}</span>
                              <span className="text-gray-400 line-through ml-1 text-[10px]">£{product.price.toFixed(2)}</span>
                            </>
                          ) : (
                            <span>£{product.price.toFixed(2)}</span>
                          )}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <Search size={32} className="mx-auto text-gray-300 mb-3" />
                <p className="text-sm text-gray-500">No products found for "{query}"</p>
                <p className="text-xs text-gray-400 mt-1">Try different keywords or use image search</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchOverlay
