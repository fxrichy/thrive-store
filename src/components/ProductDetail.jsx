import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ShoppingBag, Check } from 'lucide-react'

const ProductDetail = ({ products, onAddToCart }) => {
  const { id } = useParams()
  const product = products.find(p => p.id === parseInt(id))
  
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [addedToCart, setAddedToCart] = useState(false)
  
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="text-lg tracking-[0.1em] text-white/70 mb-4 uppercase">Product not found</h2>
          <Link to="/" className="text-xs tracking-[0.2em] text-white/50 hover:text-white uppercase underline">Return to shop</Link>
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

  return (
    <div className="pt-24 pb-16 px-6 max-w-[1400px] mx-auto">
      {/* Back Link */}
      <Link 
        to="/" 
        className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] text-white/50 hover:text-white transition-colors mb-8 uppercase"
      >
        <ArrowLeft size={14} />
        Back to shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Product Image */}
        <div className="relative aspect-[3/4] bg-zinc-950">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {product.soldOut && (
            <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
              <span className="text-sm tracking-[0.2em] text-white/70 uppercase">Sold Out</span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col lg:pt-8">
          <h1 className="text-lg tracking-[0.1em] text-white/90 uppercase mb-2">
            {product.name}
          </h1>
          
          <p className="text-[11px] tracking-[0.15em] text-white/50 uppercase mb-8">
            ${product.price} USD
          </p>
          
          <p className="text-sm text-white/60 leading-relaxed mb-10 max-w-md">
            {product.description}
          </p>

          {!product.soldOut && (
            <>
              {/* Size Selection */}
              <div className="mb-6">
                <p className="text-[10px] tracking-[0.2em] text-white/40 uppercase mb-3">
                  Size {selectedSize && `- ${selectedSize}`}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[48px] px-4 py-2 text-[11px] tracking-[0.1em] uppercase border transition-all ${
                        selectedSize === size
                          ? 'border-white text-white'
                          : 'border-white/20 text-white/50 hover:border-white/40'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selection */}
              <div className="mb-10">
                <p className="text-[10px] tracking-[0.2em] text-white/40 uppercase mb-3">
                  Color {selectedColor && `- ${selectedColor}`}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 text-[11px] tracking-[0.1em] uppercase border transition-all ${
                        selectedColor === color
                          ? 'border-white text-white'
                          : 'border-white/20 text-white/50 hover:border-white/40'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={addedToCart}
                className={`w-full max-w-xs py-3 text-[11px] tracking-[0.2em] uppercase border transition-all duration-300 flex items-center justify-center gap-3 ${
                  addedToCart
                    ? 'border-green-500 text-green-500'
                    : 'border-white/30 text-white/70 hover:border-white hover:text-white'
                }`}
              >
                {addedToCart ? (
                  <>
                    <Check size={14} />
                    Added
                  </>
                ) : (
                  <>
                    <ShoppingBag size={14} />
                    Add to Cart
                  </>
                )}
              </button>
            </>
          )}

          {product.soldOut && (
            <button
              disabled
              className="w-full max-w-xs py-3 text-[11px] tracking-[0.2em] uppercase border border-white/10 text-white/30 cursor-not-allowed"
            >
              Sold Out
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
