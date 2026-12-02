import { X, Star, ShoppingCart, Truck, ShieldCheck } from "lucide-react";

function ProductDetailsModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100 transition"
        >
          <X size={20} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product image */}
          <div className="bg-gray-50 min-h-72 flex items-center justify-center p-8">
            <img
              src={product.image}
              alt={product.name}
              className="w-full max-h-[420px] object-contain rounded-2xl"
            />
          </div>

          {/* Product information */}
          <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
            <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">
              {product.category}
            </p>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950">
              {product.name}
            </h2>

            <div className="flex items-center gap-2 mt-4">
              <Star size={17} className="fill-amber-400 text-amber-400" />
              <span className="font-semibold text-gray-700">
                {product.rating}
              </span>
              <span className="text-sm text-gray-400">
                ({product.reviews} reviews)
              </span>
            </div>

            <div className="flex items-center gap-3 mt-6">
              <span className="text-3xl font-extrabold text-gray-950">
                ₹{product.price.toLocaleString("en-IN")}
              </span>

              <span className="text-gray-400 line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>

              <span className="bg-green-100 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full">
                {discount}% OFF
              </span>
            </div>

            <p className="text-gray-500 leading-relaxed mt-5">
              {product.description ||
                `Discover the quality and style of our ${product.name}. Designed to bring comfort, value, and a better everyday experience.`}
            </p>

            {/* Benefits */}
            <div className="space-y-3 mt-6 text-sm text-gray-600">
              <div className="flex items-center gap-3">
                <Truck size={18} className="text-primary" />
                Free shipping on eligible orders
              </div>

              <div className="flex items-center gap-3">
                <ShieldCheck size={18} className="text-primary" />
                Quality checked products
              </div>
            </div>

            <button
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="mt-8 w-full flex items-center justify-center gap-2 bg-primary text-white py-4 rounded-xl font-semibold hover:bg-primary-dark transition"
            >
              <ShoppingCart size={19} />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsModal;