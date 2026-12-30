export default function InstructorFilters() {
  const specialties = [
    "All Specialties",
    "Development",
    "Design",
    "Data Science",
    "Business",
    "Marketing",
    "Photography",
  ];

  return (
    <section className="bg-white border-b border-gray-100 sticky top-16 md:top-20 z-40 backdrop-blur-md bg-white/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Specialty pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 flex-1">
            {specialties.map((s, i) => (
              <button
                key={s}
                type="button"
                className={`shrink-0 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                  i === 0
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-200/60 hover:shadow-lg hover:shadow-indigo-300/70 hover:-translate-y-0.5"
                    : "text-gray-600 bg-gray-50 hover:bg-indigo-50 hover:text-indigo-600 hover:-translate-y-0.5"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Search (visual) */}
          <div className="relative group shrink-0 lg:w-72">
            <svg className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search instructors..."
              className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300"
            />
          </div>
        </div>
      </div>
    </section>
  );
}