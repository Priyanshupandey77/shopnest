import { ArrowRight, Sparkles, Headphones } from "lucide-react";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FAF8FF] via-[#F2EAFF] to-[#E9DEFF]">

      {/* Background Decoration */}
      <div className="absolute -top-20 -right-20 w-64 sm:w-96 h-64 sm:h-96 bg-purple-300/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 lg:py-20">

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-9 sm:gap-12 lg:gap-8">

          {/* LEFT CONTENT */}
          <div className="text-center lg:text-left space-y-5 sm:space-y-7">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/80 text-primary px-4 py-2 rounded-full text-xs sm:text-sm font-semibold shadow-sm border border-purple-100">

              <Sparkles size={16} />

              New Collection 2026

            </div>

            {/* Heading */}
            <h1 className="text-[clamp(2.35rem,8vw,4.5rem)] font-extrabold leading-[1.12] tracking-tight text-gray-950">

              Shop Smarter,

              <br />

              <span className="bg-gradient-to-r from-[#5425D0] to-[#9B5CFF] bg-clip-text text-transparent">
                Live Better.
              </span>

            </h1>

            {/* Description */}
            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-md mx-auto lg:mx-0 px-2 sm:px-0">

              Discover amazing products at unbeatable prices.
              Upgrade your lifestyle with our exclusive collection
              of premium products.

            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">

              <button className="group flex items-center justify-center gap-3 w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-full font-semibold shadow-lg shadow-purple-300/40 hover:bg-primary-dark hover:-translate-y-1 transition-all duration-300">

                Shop Now

                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />

              </button>

              <button className="w-full sm:w-auto px-8 py-4 rounded-full border border-purple-200 text-primary font-semibold hover:bg-white transition-all duration-300">

                Explore Collection

              </button>

            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-3 pt-3 text-xs sm:text-sm text-gray-600">

              <span>✓ Free Shipping</span>
              <span>✓ Easy Returns</span>
              <span>✓ Secure Payments</span>

            </div>

          </div>


          {/* RIGHT PRODUCT SHOWCASE */}
          <div className="relative w-full max-w-[460px] sm:max-w-lg mx-auto px-1 sm:px-0">

            <div className="relative aspect-square w-full rounded-[1.5rem] sm:rounded-[2.5rem] bg-gradient-to-br from-[#E6D8FF] via-[#DCC9FF] to-[#CBB0FF] flex items-center justify-center overflow-hidden shadow-[0_20px_60px_rgba(84,37,208,0.15)]">

              {/* Decorative Circle */}
              <div className="absolute w-[75%] h-[75%] rounded-full border border-white/40" />

              <div className="absolute w-[60%] h-[60%] rounded-full bg-white/30 blur-2xl" />

              {/* Product Image */}
              <img
                src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=1000&q=90"
                alt="Premium wireless headphones"
                className="relative z-10 w-[82%] h-[82%] object-cover rounded-3xl drop-shadow-2xl hover:scale-105 transition-transform duration-700"
              />

              {/* Discount Badge */}
              <div className="absolute top-3 right-3 sm:top-7 sm:right-7 z-20 w-[68px] h-[68px] sm:w-24 sm:h-24 rounded-full bg-primary text-white flex flex-col items-center justify-center shadow-xl rotate-12">

                <span className="text-[9px] sm:text-xs">UP TO</span>

                <span className="text-xl sm:text-3xl font-extrabold">
                  50%
                </span>

                <span className="text-[9px] sm:text-xs font-bold">
                  OFF
                </span>

              </div>

              {/* Product Information Card */}
              <div className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 z-20">

                <div className="flex items-center gap-2 sm:gap-3 bg-white/90 backdrop-blur-xl border border-white/70 rounded-xl sm:rounded-2xl p-2 sm:p-4 shadow-xl">

                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-purple-100 flex items-center justify-center text-primary shrink-0">

                    <Headphones size={20} />

                  </div>

                  <div>

                    <p className="text-[10px] sm:text-xs text-gray-500">
                      Trending Now
                    </p>

                    <p className="text-xs sm:text-sm font-bold text-gray-900">
                      Premium Audio
                    </p>

                    <p className="text-[9px] sm:text-xs text-primary font-semibold">
                      Experience the sound
                    </p>

                  </div>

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