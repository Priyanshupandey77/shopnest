import { ArrowUpRight } from "lucide-react";

function CategoryCard({ title, subtitle, image, color }) {
  return (
    <a
      href="#products"
      className="group relative block h-64 sm:h-72 overflow-hidden rounded-3xl"
    >
      {/* Background image */}
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* Image overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-t ${color} opacity-80`}
      />

      {/* Card content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-7">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-white/80 text-sm font-medium mb-2">
              {subtitle}
            </p>

            <h3 className="text-white text-2xl sm:text-3xl font-bold tracking-tight">
              {title}
            </h3>
          </div>

          <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-primary transition-all duration-300 group-hover:rotate-45 group-hover:scale-110">
            <ArrowUpRight size={22} />
          </div>
        </div>
      </div>
    </a>
  );
}

export default CategoryCard;