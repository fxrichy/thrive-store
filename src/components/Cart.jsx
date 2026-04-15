import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'

const Cart = ({ isOpen, onClose, cart, onRemove, onUpdateQuantity, total }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Cart Panel */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-black border-l border-white/10 flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10"
        >
          <h2 className="text-xs tracking-[0.2em] text-white/70 uppercase"
          >
            Your Cart
          </h2>
          <button 
            onClick={onClose}
            className="text-white/50 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6"
        >
          {cart.length === 0 ? (
            <div className="text-center py-12"
            >
              <ShoppingBag size={32} className="mx-auto text-white/20 mb-4" />
              <p className="text-xs tracking-[0.15em] text-white/40 uppercase">Your cart is empty</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4"
              >
                {/* Product Image */}
                <div className="w-20 h-24 bg-zinc-950 overflow-hidden flex-shrink-0"
                >
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover opacity-80"
                  />
                </div>
                
                {/* Product Details */}
                <div className="flex-1"
                >
                  <h3 className="text-[11px] tracking-[0.1em] text-white/80 uppercase mb-1"
                  >
                    {item.name}
                  </h3>
                  <p className="text-[10px] text-white/40 mb-1"
                  >
                    {item.size} / {item.color}
                  </p>
                  <p className="text-[11px] text-white/60"
                  >
                    ${item.price}
                  </p>
                  
                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3 mt-3"
                  >
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="w-6 h-6 flex items-center justify-center border border-white/20 text-white/40 hover:border-white/40 text-xs"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-white/70 text-xs w-6 text-center"
                    >
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="w-6 h-6 flex items-center justify-center border border-white/20 text-white/40 hover:border-white/40 text-xs"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
                
                {/* Remove Button */}
                <button
                  onClick={() => onRemove(item.id)}
                  className="text-white/30 hover:text-white/60 transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-white/10 p-6 space-y-4"
          >
            {/* Subtotal */}
            <div className="flex justify-between items-center"
            >
              <span className="text-[11px] tracking-[0.15em] text-white/50 uppercase">Subtotal</span>
              <span className="text-white/90 text-sm">${total.toFixed(2)} USD</span>
            </div>
            
            {/* Shipping Note */}
            <p className="text-[10px] text-white/30"
            >
              Shipping & taxes calculated at checkout
            </p>
            
            {/* Checkout Button */}
            <button className="w-full py-3 text-[11px] tracking-[0.2em] uppercase border border-white/30 text-white/70 hover:border-white hover:text-white transition-colors"
            >
              Checkout
            </button>
            
            {/* Continue Shopping */}
            <button 
              onClick={onClose}
              className="w-full py-3 text-[10px] tracking-[0.15em] uppercase text-white/40 hover:text-white/60 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart
