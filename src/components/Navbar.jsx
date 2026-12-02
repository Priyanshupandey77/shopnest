import { Heart, ShoppingCart, Search, Menu, X, User } from "lucide-react";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar({
  cartCount = 0,
  wishlistCount = 0,
  onCartClick,
  searchTerm = "",
  onSearchChange,
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigate = useNavigate();

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4">
        {/* Main Navbar */}
        <div className="flex items-center justify-between gap-8">
          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="text-3xl font-extrabold text-primary shrink-0"
          >
            ShopNest<span className="text-gray-900">.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-600">
            <Link
              to="/"
              className="text-primary hover:text-primary-dark transition"
            >
              Home
            </Link>

            <Link to="/#categories" className="hover:text-primary transition">
              Categories
            </Link>

            <Link to="/#products" className="hover:text-primary transition">
              Deals
            </Link>

            <Link to="/#about" className="hover:text-primary transition">
              About
            </Link>
          </div>

          {/* Desktop Search */}
          <div className="hidden lg:flex items-center bg-gray-100 rounded-full px-4 py-3 w-72">
            <Search size={19} className="text-gray-400 shrink-0" />

            <input
              type="search"
              value={searchTerm}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="w-full bg-transparent outline-none text-sm ml-2"
            />
          </div>

          {/* Navbar Actions */}
          <div className="flex items-center gap-5">
            {/* Wishlist */}
            <button
              onClick={() => navigate("/wishlist")}
              aria-label="Open wishlist"
              className="relative text-gray-700 hover:text-primary transition"
            >
              <Heart size={22} />

              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-primary text-white text-xs flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={onCartClick}
              aria-label="Open shopping cart"
              className="relative text-gray-700 hover:text-primary transition"
            >
              <ShoppingCart size={23} />

              <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            </button>

            {/* User Icon */}
            <button
              aria-label="User account"
              className="hidden sm:block text-gray-600 hover:text-primary transition"
            >
              <User size={22} />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              className="lg:hidden text-gray-700 hover:text-primary transition"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white mt-4 pt-5 pb-2">
            <div className="flex flex-col gap-4">
              <Link
                to="/"
                onClick={closeMenu}
                className="font-medium text-gray-700 hover:text-primary transition"
              >
                Home
              </Link>

              <Link
                to="/#categories"
                onClick={closeMenu}
                className="font-medium text-gray-700 hover:text-primary transition"
              >
                Categories
              </Link>

              <Link
                to="/#products"
                onClick={closeMenu}
                className="font-medium text-gray-700 hover:text-primary transition"
              >
                Products
              </Link>

              <Link
                to="/wishlist"
                onClick={closeMenu}
                className="font-medium text-gray-700 hover:text-primary transition"
              >
                My Wishlist ({wishlistCount})
              </Link>

              {/* Mobile Search */}
              <div className="flex items-center gap-3 border border-gray-200 rounded-full px-4 py-3">
                <Search size={18} className="text-gray-400 shrink-0" />

                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => {
                    onSearchChange(event.target.value);
                    navigate("/");
                  }}
                  placeholder="Search products..."
                  aria-label="Search products"
                  className="w-full bg-transparent outline-none text-sm"
                />     
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
