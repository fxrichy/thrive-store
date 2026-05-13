import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ShoppingBag, Heart, Share2, Star, Check, Minus, Plus } from 'lucide-react'
import { getProductById, products } from '../data/products'

const ProductDetail = ({ onAddToCart }) => {
  const { id } = useParams()
  const product = getProductById(id)
  
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [addedToCart, setAddedToCart] = useState(false)
  const [currentImage, setCurrentImage] = useState(0)
  const [isLiked, setIsLiked] = useState(false)
  
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 bg-white">
        <div className="text-center">
          <p className="text-sm text-gray-500 mb-4">Product not found</p>
          <Link to="/" className="text-xs text-gray-400 underline">Return to shop</Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    if (product.soldOut) return
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color')
      return
    }
    
    onAddToCart(product, selectedSize, selectedColor)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const discountedPrice = product.discount
    ? (product.price * (100 - product.discount)) / 100
    : product.price

  // Related products from same category
  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 6)

  return (
    <div className="bg-white min-h-screen pb-8">
      {/* Mobile Image Carousel */}
      <div className="relative aspect-square bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        
        {/* Back button */}
        <Link 
          to="/"
          className="absolute top-4 left-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-sm"
        >
          <ArrowLeft size={20} className="text-gray-800" />
        </Link>
        
        {/* Action buttons */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button 
            onClick={() => setIsLiked(!isLiked)}
            className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-sm"
          >
            <Heart size={20} className={isLiked ? 'text-red-500 fill-red-500' : 'text-gray-800'} />
          </button>
          <button className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-sm">
            <Share2 size={20} className="text-gray-800" />
          </button>
        </div>

        {/* Image dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-white" />
          <div className="w-2 h-2 rounded-full bg-white/50" />
        </div>
      </div>

      {/* Product Info */}
      <div className="px-4 py-4">
        {/* Title & Price */}
        <div className="flex items-start justify-between gap-4 mb-2">
          <h1 className="text-base font-bold text-gray-900 leading-tight">
            {product.name}
          </h1>
          <div className="text-right flex-shrink-0">
            <p className="text-lg font-bold text-gray-900">
              £{discountedPrice.toFixed(2)}
            </p>
            {product.discount > 0 && (
              <p className="text-xs text-gray-400 line-through">
                £{product.price.toFixed(2)}
              </p>
            )}
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={12} 
                className={i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">{product.rating}</span>
          <span className="text-xs text-gray-400">({product.reviews} reviews)</span>
        </div>

        {/* Description */}
        <p className="text-xs text-gray-500 mb-4 leading-relaxed">
          {product.description}
        </p>

        {/* Color Selection */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-800 mb-2">
            Color {selectedColor && `— ${selectedColor}`}
          </p>
          <div className="flex flex-wrap gap-2">
            {product.colors.map(color => {
              const colorMap = {
                'Black': '#1a1a1a',
                'White': '#ffffff',
                'Cream': '#f5f5dc',
                'Oatmeal': '#e6ddd4',
                'Sage': '#9caf88',
                'Nude': '#e8d4c4',
                'Chocolate': '#5d4037',
                'Taupe': '#b8a99a',
                'Navy': '#1a237e',
                'Plaid': '#c62828',
                'Bone': '#e3d5c5',
                'Mocha': '#8d6e63',
                'Pink': '#f8bbd0',
                'Grey': '#9e9e9e',
                'Red': '#d32f2f',
                'Tortoise': '#6d4c41',
                'Clear': '#e0e0e0',
                'Cognac': '#8b4513',
                'Indigo': '#3f51b5',
                'Washed Black': '#424242',
                'Vintage': '#795548',
                'Light Wash': '#90caf9',
                'Sand': '#d7ccc8',
                'Brown': '#5d4037',
                'Blue': '#1976d2',
                'Olive': '#689f38',
                'Khaki': '#c5b99a',
                'Charcoal': '#424242',
                'Sandalwood': '#d7ccc8',
                'Vanilla': '#fff8e1',
                'Lavender': '#e1bee7',
                'Terracotta': '#e64a19',
                'Natural': '#d7ccc8',
              }
              return (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-8 h-8 rounded-full border-2 transition-all ${
                    selectedColor === color 
                      ? 'border-gray-900 scale-110' 
                      : 'border-gray-200'
                  }`}
                  style={{ backgroundColor: colorMap[color] || '#ccc' }}
                  title={color}
                />
              )
            })}
          </div>
        </div>

        {/* Size Selection */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-800 mb-2">
            Size {selectedSize && `— ${selectedSize}`}
          </p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map(size => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`min-w-[48px] px-3 py-2 text-xs font-medium rounded-lg border transition-all ${
                  selectedSize === size
                    ? 'border-gray-900 bg-gray-900 text-white'
                    : 'border-gray-200 text-gray-700 hover:border-gray-300'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Sold Out or Add to Cart */}
        {product.soldOut ? (
          <button
            disabled
            className="w-full py-3.5 bg-gray-100 text-gray-400 text-sm font-bold rounded-lg cursor-not-allowed"
          >
            Sold Out
          </button>
        ) : (
          <button
            onClick={handleAddToCart}
            disabled={addedToCart}
            className={`w-full py-3.5 text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition-all ${
              addedToCart
                ? 'bg-green-500 text-white'
                : 'bg-gray-900 text-white hover:bg-gray-800'
            }`}
          >
            {addedToCart ? (
              <>
                <Check size={16} />
                Added to Cart
              </>
            ) : (
              <>
                <ShoppingBag size={16} />
                Add to Cart — £{discountedPrice.toFixed(2)}
              </>
            )}
          </button>
        )}

        {/* Trust Badges */}
        <div className="grid grid-cols-3 gap-2 mt-4 py-3 border-t border-gray-100">
          <div className="text-center">
            <p className="text-[10px] font-semibold text-gray-800">Free Shipping</p>
            <p className="text-[9px] text-gray-400">Orders £50+</p>
          </div>
          <div className="text-center">
            <p className="text-[10px] font-semibold text-gray-800">Fast Delivery</p>
            <p className="text-[9px] text-gray-400">2-4 Days</p>
          </div>
          <div className="text-center">
            <p className="text-[10px] font-semibold text-gray-800">Easy Returns</p>
            <p className="text-[9px] text-gray-400">30 Days</p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="px-4 mt-4">
          <h2 className="text-sm font-bold text-gray-900 mb-3">You May Also Like</h2>
          <div className="grid grid-cols-2 gap-x-2 gap-y-3">
            {related.map(p => (
              <Link key={p.id} to={`/product/${p.id}`} className="block">
                <div className="aspect-[3/4] rounded-lg overflow-hidden bg-gray-100 mb-1.5">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <p className="text-xs font-medium text-gray-800 line-clamp-2">{p.name}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <Star size={10} className="text-amber-400 fill-amber-400" />
                  <span className="text-[10px] text-gray-500">{p.rating}</span>
                </div>
                <p className="text-xs font-bold text-gray-900 mt-0.5">
                  £{p.discount 
                    ? ((p.price * (100 - p.discount)) / 100).toFixed(2) 
                    : p.price.toFixed(2)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductDetail
