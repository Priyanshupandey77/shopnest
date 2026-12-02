import CategoryCard from "./CategoryCard";

const categories = [
  {
    title: "Electronics",
    subtitle: "Smart tech for everyday life",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900&q=85",
    color: "from-blue-950/90 via-blue-900/30 to-transparent",
  },
  {
    title: "Fashion",
    subtitle: "Style that speaks for you",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=85",
    color: "from-pink-950/90 via-pink-900/30 to-transparent",
  },
  {
    title: "Home & Living",
    subtitle: "Make your space feel special",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=85",
    color: "from-amber-950/90 via-amber-900/30 to-transparent",
  },
  {
    title: "Beauty",
    subtitle: "Your daily self-care essentials",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&q=85",
    color: "from-purple-950/90 via-purple-900/30 to-transparent",
  },
  {
    title: "Sports",
    subtitle: "Move, train, and perform",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=85",
    color: "from-green-950/90 via-green-900/30 to-transparent",
  },
  {
    title: "Books & Stationery",
    subtitle: "Inspire, learn, and create",
    image:
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=900&q=85",
    color: "from-orange-950/90 via-orange-900/30 to-transparent",
  },
];

function Categories() {
  return (
    <section id="categories" className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section heading */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">
              Explore ShopNest
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight">
              Shop by <span className="text-primary">Category</span>
            </h2>

            <p className="text-gray-500 mt-4 max-w-xl leading-relaxed">
              Find everything you love, all in one place. Explore our carefully
              selected collections.
            </p>
          </div>

          <a
            href="#products"
            className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all"
          >
            View all categories
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((category) => (
            <CategoryCard
              key={category.title}
              title={category.title}
              subtitle={category.subtitle}
              image={category.image}
              color={category.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
