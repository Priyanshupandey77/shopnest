import { useEffect, useState } from "react";
import {
  BrowserRouter,
  useLocation,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Products from "./components/Products";
import ProductDetailsModal from "./components/ProductDetailsModal";
import CartDrawer from "./components/CartDrawer";
import WishlistPage from "./components/WishlistPage";
import Footer from "./components/Footer";

import { products } from "./data/products";

function getStoredValue(key, fallbackValue) {
  try {
    const storedValue = localStorage.getItem(key);

    return storedValue ? JSON.parse(storedValue) : fallbackValue;
  } catch (error) {
    console.error(`Error reading ${key} from localStorage:`, error);
    return fallbackValue;
  }
}

function App() {
  const [cart, setCart] = useState(() => getStoredValue("shopnest-cart", []));

  const [wishlist, setWishlist] = useState(() =>
    getStoredValue("shopnest-wishlist", []),
  );
  useEffect(() => {
    localStorage.setItem("shopnest-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("shopnest-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Add product to cart
  const handleAddToCart = (product) => {
    setCart((currentCart) => {
      const existingProduct = currentCart.find(
        (item) => item.id === product.id,
      );

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  // Add/remove product from wishlist
  const handleToggleWishlist = (productId) => {
    setWishlist((currentWishlist) =>
      currentWishlist.includes(productId)
        ? currentWishlist.filter((id) => id !== productId)
        : [...currentWishlist, productId],
    );
  };

  // Update cart quantity
  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item,
      ),
    );
  };

  // Remove item from cart
  const handleRemoveItem = (productId) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== productId),
    );
  };

  // Search products by name or category
  const filteredProducts = products.filter((product) => {
    const query = searchTerm.trim().toLowerCase();

    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  });

  // Get wishlist products
  const wishlistProducts = products.filter((product) =>
    wishlist.includes(product.id),
  );

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  function ScrollToSection() {
    const location = useLocation();

    useEffect(() => {
      if (location.hash) {
        const sectionId = location.hash.substring(1);

        setTimeout(() => {
          const section = document.getElementById(sectionId);

          section?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 100);
      } else {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }
    }, [location.key]);

    return null;
  }

  return (
    <BrowserRouter>
      <ScrollToSection />
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onCartClick={() => setIsCartOpen(true)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <Routes>
        {/* Home page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Categories />

              <Products
                productsToShow={filteredProducts}
                onAddToCart={handleAddToCart}
                onViewDetails={setSelectedProduct}
                wishlist={wishlist}
                onToggleWishlist={handleToggleWishlist}
                searchTerm={searchTerm}
              />
            </>
          }
        />

        {/* Wishlist page */}
        <Route
          path="/wishlist"
          element={
            <WishlistPage
              products={wishlistProducts}
              onAddToCart={handleAddToCart}
              onViewDetails={setSelectedProduct}
              wishlist={wishlist}
              onToggleWishlist={handleToggleWishlist}
            />
          }
        />

        {/* Unknown route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />

      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </BrowserRouter>
  );
}

export default App;
