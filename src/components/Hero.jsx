import { ArrowUpRight, ArrowRight, Sparkles, Star } from "lucide-react";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F7F5F0]">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-200/30 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16">
          {/* LEFT CONTENT */}
          <div className="relative z-10 text-center lg:text-left">
            {/* Label */}
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold text-gray-700 mb-6">
              <Sparkles size={15} className="text-primary" />
              Your everyday shopping destination
            </div>

            {/* Heading */}
            <h1 className="text-[clamp(2.8rem,7vw,5.5rem)] font-black leading-[0.98] tracking-tight text-gray-950">
              Good finds.
              <br />
              <span className="text-primary">Great prices.</span>
              <br />
              <span className="font-medium italic text-gray-500">
                Better living.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 text-gray-600 text-base sm:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">
              Discover products that make everyday life a little better. From
              tech essentials to lifestyle favorites, find something you'll
              love.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-8">
              <a
                href="#products"
                className="group flex items-center justify-center gap-3 w-full sm:w-auto bg-gray-950 text-white px-8 py-4 rounded-full font-semibold hover:bg-primary transition-all duration-300"
              >
                Shop Now
                <ArrowRight
                  size={19}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>

              <a
                href="#categories"
                className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-full border border-gray-300 text-gray-800 font-semibold hover:bg-white transition-all duration-300"
              >
                Explore Categories
                <ArrowUpRight size={18} />
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 mt-9 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <span className="text-primary font-bold">✓</span>
                Free Shipping
              </div>

              <div className="flex items-center gap-2">
                <span className="text-primary font-bold">✓</span>
                Easy Returns
              </div>

              <div className="flex items-center gap-2">
                <span className="text-primary font-bold">✓</span>
                Secure Checkout
              </div>
            </div>
          </div>

          {/* RIGHT PRODUCT SHOWCASE */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-[520px]">
              {/* Background Glow */}
              <div className="absolute inset-10 rounded-full bg-violet-300/60 blur-3xl" />

              {/* Product Container */}
              <div className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#F0EAFE] via-[#E5DBFF] to-[#D4C5FA]">
                {/* Decorative Circle */}
                <div className="absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60" />

                {/* Product Image */}
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=90"
                  alt="Premium wireless headphones"
                  className="absolute inset-0 h-full w-full scale-100 object-contain mix-blend-multiply transition-transform duration-700 hover:scale-110"
                />

                {/* Rating Card */}
                <div className="absolute left-5 top-6 rounded-2xl bg-white/90 px-4 py-3 shadow-lg backdrop-blur-md sm:left-8 sm:top-8">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star size={15} fill="currentColor" />
                    <span className="text-sm font-bold text-gray-900">4.9</span>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    Top rated product
                  </p>
                </div>

                {/* Featured Product Card */}
                <div className="absolute bottom-5 right-5 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur-md sm:bottom-8 sm:right-8">
                  <p className="text-xs font-medium text-gray-500">
                    Featured Product
                  </p>
                  <h3 className="mt-1 text-sm font-bold text-gray-900">
                    Sony Studio Headphones
                  </h3>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-lg font-bold text-primary">
                      ₹2,499
                    </span>
                    <span className="text-xs text-gray-400 line-through">
                      ₹4,999
                    </span>
                  </div>
                  <p className="mt-1 text-[10px] font-semibold text-green-600">
                    50% OFF · Limited Deal
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
