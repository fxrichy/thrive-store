import { Link } from 'react-router-dom'
import { products } from '../data/products'

const ProductGrid = () => {
  return (
    <section id="shop" className="py-12 px-6 max-w-[1800px] mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
        {products.map((product) => (
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            className="group block"
          >
            {/* Product Image Container */}
            <div className="relative aspect-[3/4] bg-zinc-950 overflow-hidden mb-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
              />
              
              {/* Hover overlay with View text */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-xs tracking-[0.2em] text-white/90 uppercase bg-black/50 px-4 py-2">
                  View {product.name}
                </span>
              </div>
              
              {/* Sold Out Badge */}
              {product.soldOut && (
                <div className="absolute top-4 left-4 bg-white text-black text-[10px] tracking-[0.15em] px-3 py-1 uppercase font-medium">
                  Sold Out
                </div>
              )}
            </div>
            
            {/* Product Info */}
            <div className="text-center">
              <p className="text-[11px] tracking-[0.15em] text-white/60 uppercase">
                {product.name}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default ProductGrid
