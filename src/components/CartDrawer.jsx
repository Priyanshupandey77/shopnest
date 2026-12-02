import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
} from "lucide-react";

function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
}) {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer */}
      <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-primary">
              <ShoppingBag size={20} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-950">
                Your Cart
              </h2>
              <p className="text-xs text-gray-500">
                {cart.reduce((sum, item) => sum + item.quantity, 0)} items
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close cart"
            className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-full bg-purple-50 flex items-center justify-center text-primary mb-5">
                <ShoppingBag size={32} />
              </div>

              <h3 className="text-xl font-bold text-gray-900">
                Your cart is empty
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                Looks like you haven't added anything yet.
              </p>

              <button
                onClick={onClose}
                className="mt-6 bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-dark transition"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 border-b border-gray-100 pb-5"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-2xl object-cover bg-gray-50"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-primary font-semibold">
                          {item.category}
                        </p>

                        <h3 className="font-bold text-gray-900 text-sm mt-1 line-clamp-2">
                          {item.name}
                        </h3>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-gray-400 hover:text-red-500 transition"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity controls */}
                      <div className="flex items-center gap-3 border border-gray-200 rounded-full px-2 py-1">
                        <button
                          onClick={() =>
                            onUpdateQuantity(item.id, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="w-6 h-6 flex items-center justify-center text-gray-600 hover:text-primary"
                        >
                          <Minus size={14} />
                        </button>

                        <span className="text-sm font-semibold min-w-4 text-center">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            onUpdateQuantity(item.id, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="w-6 h-6 flex items-center justify-center text-gray-600 hover:text-primary"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <p className="font-extrabold text-gray-950">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-gray-100 px-6 py-6 bg-white">
            <div className="flex justify-between text-sm text-gray-500 mb-3">
              <span>Shipping</span>
              <span className="text-green-600 font-semibold">Free</span>
            </div>

            <div className="flex justify-between items-center mb-5">
              <span className="text-lg font-bold text-gray-900">
                Subtotal
              </span>

              <span className="text-2xl font-extrabold text-gray-950">
                ₹{subtotal.toLocaleString("en-IN")}
              </span>
            </div>

            <button
              onClick={() => alert("Checkout UI is coming soon!")}
              className="w-full flex items-center justify-center gap-3 bg-primary text-white py-4 rounded-xl font-semibold hover:bg-primary-dark transition"
            >
              Proceed to Checkout
              <ArrowRight size={18} />
            </button>

            <p className="text-xs text-center text-gray-400 mt-4">
              Taxes and delivery details are calculated at checkout.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;