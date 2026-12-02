import ProductCard from "./ProductCard";

function Products({
  productsToShow,
  onAddToCart,
  onViewDetails,
  wishlist,
  onToggleWishlist,
  searchTerm,
}) {
  return (
    <section
      id="products"
      className="py-16 sm:py-20 lg:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">
            Handpicked for you
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight">
            Trending <span className="text-primary">Products</span>
          </h2>

          <p className="text-gray-500 mt-4 leading-relaxed">
            Discover our most-loved products, selected to bring
            quality and style into your everyday life.
          </p>
        </div>

        {/* Search result message */}
        {searchTerm && (
          <p className="text-gray-500 text-sm mb-6">
            Showing results for{" "}
            <span className="font-semibold text-gray-900">
              "{searchTerm}"
            </span>
          </p>
        )}

        {/* Products */}
        {productsToShow.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {productsToShow.map((product) => (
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
          <div className="py-16 text-center">
            <h3 className="text-2xl font-bold text-gray-900">
              No products found
            </h3>

            <p className="text-gray-500 mt-3">
              Try searching with a different product name or category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Products;