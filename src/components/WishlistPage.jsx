import { Heart, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";

function WishlistPage({
  products,
  onAddToCart,
  onViewDetails,
  wishlist,
  onToggleWishlist,
}) {
  return (
    <main className="min-h-[60vh] bg-[#FAFAFC] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 text-primary flex items-center justify-center">
              <Heart size={24} className="fill-current" />
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-950">
                My Wishlist
              </h1>

              <p className="text-gray-500 mt-1">
                {products.length} saved{" "}
                {products.length === 1 ? "product" : "products"}
              </p>
            </div>
          </div>
        </div>

        {/* Wishlist products */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onViewDetails={onViewDetails}
                isFavorite={wishlist.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-gray-100 p-10 sm:p-16 text-center">
            <div className="w-20 h-20 rounded-full bg-purple-50 text-primary flex items-center justify-center mx-auto mb-6">
              <Heart size={32} />
            </div>

            <h2 className="text-2xl font-bold text-gray-950">
              Your wishlist is empty
            </h2>

            <p className="text-gray-500 mt-3 max-w-md mx-auto">
              Save your favorite products by clicking the heart
              icon on any product.
            </p>

            <Link
              to="/#products"
              className="inline-flex items-center gap-2 mt-7 bg-primary text-white px-7 py-3.5 rounded-full font-semibold hover:bg-primary-dark transition"
            >
              <ShoppingBag size={18} />
              Explore Products
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

export default WishlistPage;