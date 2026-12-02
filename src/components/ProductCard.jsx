import { Heart, Star, ShoppingCart } from "lucide-react";

function ProductCard({
  product,
  onAddToCart,
  onViewDetails,
  isFavorite,
  onToggleWishlist,
}) {
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100,
  );

  return (
    <div className="group bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-purple-100/60 transition-all duration-300 hover:-translate-y-1">
      {/* Product image */}
      <div className="relative bg-gray-50 aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Discount */}
        <span className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full">
          -{discount}%
        </span>

        {/* Wishlist */}
        <button
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={isFavorite}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
        >
          <Heart
            size={19}
            className={
              isFavorite ? "fill-red-500 text-red-500" : "text-gray-600"
            }
          />
        </button>
      </div>

      {/* Product info */}
      <div className="p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
          {product.category}
        </p>

        <h3 className="text-base sm:text-lg font-bold text-gray-900 line-clamp-1">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-2">
          <Star size={15} className="fill-amber-400 text-amber-400" />

          <span className="text-sm font-semibold text-gray-700">
            {product.rating}
          </span>

          <span className="text-xs text-gray-400">
            ({product.reviews} reviews)
          </span>
        </div>

        {/* Details */}
        <button
          onClick={() => onViewDetails(product)}
          className="mt-3 text-sm font-semibold text-primary hover:text-primary-dark transition"
        >
          View Details →
        </button>

        {/* Price */}
        <div className="flex items-center gap-2 mt-4">
          <span className="text-xl font-extrabold text-gray-950">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          <span className="text-sm text-gray-400 line-through">
            ₹{product.originalPrice.toLocaleString("en-IN")}
          </span>
        </div>

        {/* Add to cart */}
        <button
          onClick={() => onAddToCart(product)}
          className="mt-5 w-full flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-xl font-semibold text-sm hover:bg-primary-dark transition-colors duration-300"
        >
          <ShoppingCart size={17} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
