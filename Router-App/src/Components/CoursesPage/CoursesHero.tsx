import { Link } from "react-router";

export default function CoursesHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 border-b border-gray-100">
      <div className="absolute top-0 -left-20 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-purple-200/40 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <nav className="inline-flex items-center gap-2 text-sm text-gray-500 mb-5">
            <Link to="/" className="transition-colors duration-300 hover:text-indigo-600">
              Home
            </Link>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-gray-800 font-medium">Courses</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight">
            Explore our
            <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              course library
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            250+ expert-led courses across development, design, data, and business.
            Find the perfect path to level up your career.
          </p>

          {/* Search bar (visual) */}
          <div className="mt-8 max-w-xl mx-auto">
            <div className="relative group">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 blur transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-60" />
              <div className="relative flex items-center bg-white rounded-2xl shadow-lg shadow-indigo-100 border border-gray-200 transition-all duration-300 group-hover:border-indigo-200">
                <svg className="w-5 h-5 text-gray-400 ml-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search courses, topics, or instructors..."
                  className="w-full bg-transparent px-3 py-4 text-sm text-gray-900 placeholder-gray-400 focus:outline-none"
                />
                <button
                  type="button"
                  className="m-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-md shadow-indigo-200/60 transition-all duration-300 hover:from-indigo-700 hover:to-purple-700 hover:shadow-lg hover:shadow-indigo-300/70 active:scale-95 shrink-0"
                >
                  Search
                </button>
              </div>
            </div>
          </div>

          {/* Quick stats */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-gray-600">
            {[
              { value: "250+", label: "Courses" },
              { value: "120+", label: "Instructors" },
              { value: "15K+", label: "Learners" },
              { value: "4.9★", label: "Avg rating" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2 group cursor-default">
                <span className="font-bold text-gray-900 transition-colors duration-300 group-hover:text-indigo-600">
                  {item.value}
                </span>
                <span className="text-gray-500">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}