import { X, Trash2, Plus, Minus, ShoppingBag, CreditCard } from 'lucide-react'

const Cart = ({ isOpen, onClose, cart, onRemove, onUpdateQuantity, total }) => {
  if (!isOpen) return null

  const handleCheckout = () => {
    // Simulate checkout flow
    alert('Proceeding to checkout with Apple Pay / Google Pay options')
  }

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Cart Panel */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white flex flex-col shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100"
        >
          <h2 className="text-sm font-bold text-gray-900">
            Your Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
          </h2>
          <button 
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto"
        >
          {cart.length === 0 ? (
            <div className="text-center py-16 px-6">
              <ShoppingBag size={48} className="mx-auto text-gray-200 mb-4" />
              <p className="text-sm text-gray-500 mb-2">Your cart is empty</p>
              <p className="text-xs text-gray-400">Browse our latest collection</p>
              <button
                onClick={onClose}
                className="mt-4 bg-gray-900 text-white text-xs font-bold px-6 py-2.5 rounded-full"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="p-4 space-y-4">
              {cart.map(item => (
                <div key={item.id} className="flex gap-3">
                  {/* Product Image */}
                  <div className="w-20 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs font-medium text-gray-800 mb-0.5">
                      {item.name}
                    </h3>
                    <p className="text-[10px] text-gray-400 mb-1">
                      {item.size} / {item.color}
                    </p>
                    <p className="text-sm font-bold text-gray-900">
                      £{item.price.toFixed(2)}
                    </p>
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center border border-gray-200 rounded text-gray-500 hover:border-gray-300"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-xs font-medium text-gray-800 w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center border border-gray-200 rounded text-gray-500 hover:border-gray-300"
                      >
                        <Plus size={12} />
                      </button>
                      
                      <button
                        onClick={() => onRemove(item.id)}
                        className="ml-auto p-1 text-gray-300 hover:text-red-500"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-gray-100 p-4 space-y-3">
            {/* Subtotal */}
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-500">Subtotal</span>
              <span className="text-sm font-bold text-gray-900">£{total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-500">Shipping</span>
              <span className="text-xs text-gray-500">{total >= 50 ? 'Free' : 'Calculated at checkout'}</span>
            </div>
            <div className="border-t border-gray-100 pt-2 flex justify-between items-center">
              <span className="text-sm font-bold text-gray-900">Total</span>
              <span className="text-lg font-bold text-gray-900">£{total.toFixed(2)}</span>
            </div>
            
            {/* Express Checkout Buttons */}
            <div className="space-y-2">
              <p className="text-[10px] text-center text-gray-400 uppercase tracking-wider">Express Checkout</p>
              
              {/* Apple Pay */}
              <button
                onClick={handleCheckout}
                className="w-full py-3 bg-black text-white rounded-lg font-semibold text-sm flex items-center justify-center gap-2 hover:bg-gray-900 transition-colors"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.72 9.73c-.04-1.54.63-2.71 1.69-3.57-.65-.84-1.63-1.3-2.84-1.42-1.17-.12-2.47.69-2.94.69-.49 0-1.97-.67-2.88-.67C8.29 4.83 5.7 6.6 5.7 9.23c0 .78.14 1.59.42 2.4.38 1.1 1.73 3.76 3.14 3.72.74-.02 1.27-.53 2.24-.53.93 0 1.42.53 2.88.51 1.19-.02 2-.97 2.74-1.92.86-1.1 1.21-2.18 1.23-2.23-.03-.01-2.37-.9-2.37-3.37-.01-1.52.99-2.25 1.04-2.28-.75-.93-1.76-1.04-2.15-1.06zM14.97 3.5c.68-.82.76-1.92.73-2.4-.7.03-1.56.47-2.06 1.05-.63.72-.74 1.7-.65 2.37.77.06 1.5-.35 1.98-.87v-.15z"/>
                </svg>
                Pay
              </button>
              
              {/* Google Pay */}
              <button
                onClick={handleCheckout}
                className="w-full py-3 bg-white border border-gray-200 text-gray-800 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center">
                  <svg width="24" height="24" viewBox="0 0 24 24">
                    <g fill="none" fillRule="evenodd">
                      <path d="M20.8 12.2c0-.6-.1-1.2-.2-1.7H12v3.3h4.9c-.2 1.1-.8 2-1.7 2.6v2.2h2.7c1.6-1.5 2.5-3.7 2.5-6.4z" fill="#4285F4"/>
                      <path d="M12 21c2.3 0 4.2-.8 5.6-2.1l-2.7-2.2c-.8.5-1.8.9-2.9.9-2.2 0-4.1-1.5-4.8-3.5H4.4v2.3C5.8 18.9 8.7 21 12 21z" fill="#34A853"/>
                      <path d="M7.2 13.1c-.2-.5-.3-1.1-.3-1.7s.1-1.2.3-1.7V7.4H4.4C3.5 9.2 3 11 3 13s.5 3.8 1.4 5.6l2.8-2.2v-.3z" fill="#FBBC05"/>
                      <path d="M12 6.4c1.2 0 2.3.4 3.2 1.2l2.4-2.4C16.2 3.6 14.3 2.8 12 2.8 8.7 2.8 5.8 4.9 4.4 7.4l2.8 2.3c.7-2 2.6-3.3 4.8-3.3z" fill="#EA4335"/>
                    </g>
                  </svg>
                  <span className="ml-1">Pay</span>
                </div>
              </button>
            </div>
            
            {/* Or divider */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-[10px] text-gray-400 uppercase">or</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            
            {/* Standard Checkout */}
            <button
              onClick={handleCheckout}
              className="w-full py-3 bg-gray-900 text-white text-xs font-bold tracking-wider uppercase rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
            >
              <CreditCard size={14} />
              Checkout with Card
            </button>
            
            <button 
              onClick={onClose}
              className="w-full py-2 text-xs text-gray-400 hover:text-gray-600"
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
