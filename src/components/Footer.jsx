import {
  ShoppingBag,
  ArrowRight,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
} from "react-icons/fa";

function Footer() {
  const socialLinks = [
    {
      name: "Instagram",
      Icon: FaInstagram,
      url: "https://instagram.com",
    },
    {
      name: "Facebook",
      Icon: FaFacebookF,
      url: "https://facebook.com",
    },
    {
      name: "Twitter",
      Icon: FaTwitter,
      url: "https://twitter.com",
    },
  ];

  return (
    <footer className="bg-[#171323] text-white">

      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

            <div>
              <p className="text-purple-300 font-semibold text-sm uppercase tracking-widest mb-3">
                Stay in the loop
              </p>

              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Get the latest deals & updates.
              </h2>

              <p className="text-gray-400 mt-3">
                Discover new arrivals and exclusive offers.
              </p>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                alert("Thank you for subscribing!");
                event.target.reset();
              }}
              className="flex w-full lg:max-w-md bg-white/10 rounded-full p-1.5 border border-white/10"
            >
              <input
                type="email"
                required
                placeholder="Enter your email"
                aria-label="Email address"
                className="flex-1 min-w-0 bg-transparent px-4 text-sm text-white placeholder:text-gray-400 outline-none"
              />

              <button
                type="submit"
                aria-label="Subscribe"
                className="w-11 h-11 shrink-0 rounded-full bg-primary flex items-center justify-center hover:bg-purple-500 transition"
              >
                <ArrowRight size={20} />
              </button>
            </form>

          </div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-2">

              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <ShoppingBag size={22} />
              </div>

              <span className="text-2xl font-extrabold">
                Shop<span className="text-purple-300">Nest</span>
              </span>

            </a>

            <p className="text-gray-400 text-sm leading-relaxed mt-5 max-w-xs">
              Your favorite destination for quality products,
              amazing deals, and a smarter shopping experience.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-3 mt-6">

              {socialLinks.map(({ name, Icon, url }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition"
                >
                  <Icon size={18} />
                </a>
              ))}

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-gray-400">

              <li>
                <a href="#" className="hover:text-white transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#categories" className="hover:text-white transition">
                  Categories
                </a>
              </li>

              <li>
                <a href="#products" className="hover:text-white transition">
                  Products
                </a>
              </li>

              <li>
                <a href="#products" className="hover:text-white transition">
                  Deals
                </a>
              </li>

            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="font-bold text-lg mb-5">
              Customer Care
            </h3>

            <ul className="space-y-3 text-sm text-gray-400">

              <li>
                <a href="#" className="hover:text-white transition">
                  Contact Us
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white transition">
                  Shipping Information
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white transition">
                  Returns & Refunds
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white transition">
                  FAQs
                </a>
              </li>

            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-5">
              Get in Touch
            </h3>

            <p className="text-sm text-gray-400 leading-relaxed">
              Have questions about your order or our products?
            </p>

            <a
              href="mailto:support@shopnest.example"
              className="inline-block text-purple-300 font-semibold mt-4 hover:text-white transition"
            >
              support@shopnest.example
            </a>

            <p className="text-sm text-gray-400 mt-2">
              Monday – Saturday
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">

          <p>
            © {new Date().getFullYear()} ShopNest. All rights reserved.
          </p>

          <p>
            Designed with care for a better shopping experience.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;