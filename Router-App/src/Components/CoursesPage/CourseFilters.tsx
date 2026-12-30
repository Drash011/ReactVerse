export default function CourseFilters() {
  const categories = [
    "All Courses",
    "Development",
    "Design",
    "Data Science",
    "Business",
    "Marketing",
    "Photography",
  ];

  const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"];
  const priceRanges = ["All Prices", "Free", "Under $50", "$50 - $100", "Over $100"];

  return (
    <section className="bg-white border-b border-gray-100 sticky top-16 md:top-20 z-40 backdrop-blur-md bg-white/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 flex-1 scrollbar-hide">
            {categories.map((cat, i) => (
              <button
                key={cat}
                type="button"
                className={`shrink-0 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                  i === 0
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-200/60 hover:shadow-lg hover:shadow-indigo-300/70 hover:-translate-y-0.5"
                    : "text-gray-600 bg-gray-50 hover:bg-indigo-50 hover:text-indigo-600 hover:-translate-y-0.5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Level + Price selects */}
          <div className="flex items-center gap-2 shrink-0">
            <select className="px-3.5 py-2 text-sm font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer transition-all duration-300 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/30">
              {levels.map((level) => (
                <option key={level}>{level}</option>
              ))}
            </select>
            <select className="px-3.5 py-2 text-sm font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer transition-all duration-300 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/30">
              {priceRanges.map((price) => (
                <option key={price}>{price}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </section>
  );
}