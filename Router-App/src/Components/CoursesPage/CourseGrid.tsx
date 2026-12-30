import { Link } from "react-router";

export default function CourseGrid() {
  const courses = [
    {
      title: "Full-Stack Web Development Bootcamp",
      category: "Development",
      price: "$89",
      originalPrice: "$149",
      duration: "12 weeks",
      level: "Intermediate",
      rating: 4.9,
      students: "2.4k",
      lessons: 84,
      gradient: "from-indigo-500 to-purple-600",
      bestseller: true,
    },
    {
      title: "Data Science & Machine Learning",
      category: "Data Science",
      price: "$99",
      originalPrice: "$179",
      duration: "14 weeks",
      level: "Advanced",
      rating: 4.8,
      students: "1.8k",
      lessons: 96,
      gradient: "from-blue-500 to-cyan-600",
      bestseller: true,
    },
    {
      title: "UI/UX Design Masterclass",
      category: "Design",
      price: "$69",
      originalPrice: "$119",
      duration: "8 weeks",
      level: "Beginner",
      rating: 4.9,
      students: "3.1k",
      lessons: 56,
      gradient: "from-pink-500 to-rose-600",
      bestseller: false,
    },
    {
      title: "Python for Beginners",
      category: "Development",
      price: "$49",
      originalPrice: "$99",
      duration: "6 weeks",
      level: "Beginner",
      rating: 4.7,
      students: "5.2k",
      lessons: 42,
      gradient: "from-green-500 to-emerald-600",
      bestseller: false,
    },
    {
      title: "Digital Marketing Strategy",
      category: "Marketing",
      price: "$59",
      originalPrice: "$109",
      duration: "7 weeks",
      level: "Intermediate",
      rating: 4.8,
      students: "2.1k",
      lessons: 48,
      gradient: "from-orange-500 to-red-600",
      bestseller: false,
    },
    {
      title: "React & Modern Frontend",
      category: "Development",
      price: "$79",
      originalPrice: "$139",
      duration: "10 weeks",
      level: "Intermediate",
      rating: 4.9,
      students: "3.7k",
      lessons: 72,
      gradient: "from-cyan-500 to-blue-600",
      bestseller: true,
    },
    {
      title: "Business Analytics with Excel",
      category: "Business",
      price: "$45",
      originalPrice: "$89",
      duration: "5 weeks",
      level: "Beginner",
      rating: 4.6,
      students: "1.5k",
      lessons: 36,
      gradient: "from-violet-500 to-purple-600",
      bestseller: false,
    },
    {
      title: "Mobile Photography Pro",
      category: "Photography",
      price: "$39",
      originalPrice: "$79",
      duration: "4 weeks",
      level: "Beginner",
      rating: 4.8,
      students: "4.2k",
      lessons: 28,
      gradient: "from-amber-500 to-orange-600",
      bestseller: false,
    },
    {
      title: "Product Management Essentials",
      category: "Business",
      price: "$85",
      originalPrice: "$149",
      duration: "9 weeks",
      level: "Intermediate",
      rating: 4.9,
      students: "1.9k",
      lessons: 64,
      gradient: "from-teal-500 to-green-600",
      bestseller: true,
    },
  ];

  return (
    <section className="bg-gray-50 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Results header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-8">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              All Courses <span className="text-gray-400 font-normal">(250)</span>
            </h2>
            <p className="mt-1 text-sm text-gray-500">Showing 1–9 of 250 results</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Sort by:</span>
            <select className="px-3.5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg cursor-pointer transition-all duration-300 hover:border-indigo-300 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/30">
              <option>Most Popular</option>
              <option>Highest Rated</option>
              <option>Newest</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <article
              key={course.title}
              className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-indigo-100 hover:-translate-y-1.5 hover:border-indigo-200 cursor-pointer flex flex-col"
            >
              {/* Thumbnail */}
              <div className={`relative h-44 bg-gradient-to-br ${course.gradient} overflow-hidden shrink-0`}>
                <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />

                <span className="absolute top-4 left-4 px-2.5 py-1 text-xs font-semibold text-white bg-white/20 backdrop-blur-sm rounded-full">
                  {course.category}
                </span>

                {course.bestseller && (
                  <span className="absolute top-4 right-4 px-2.5 py-1 text-xs font-bold text-gray-900 bg-yellow-400 rounded-full shadow-sm">
                    Bestseller
                  </span>
                )}

                <div className="absolute inset-0 flex items-center justify-center opacity-30 transition-transform duration-500 group-hover:scale-110">
                  <svg className="w-20 h-20 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
                    <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>

                {/* Play overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="w-14 h-14 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg transform scale-75 transition-transform duration-300 group-hover:scale-100">
                    <svg className="w-6 h-6 text-indigo-600 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-1 text-sm mb-2">
                  <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-semibold text-gray-900">{course.rating}</span>
                  <span className="text-gray-500">({course.students})</span>
                  <span className="mx-1.5 text-gray-300">•</span>
                  <span className="text-gray-500">{course.level}</span>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 leading-snug transition-colors duration-300 group-hover:text-indigo-600">
                  {course.title}
                </h3>

                {/* Meta */}
                <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    {course.lessons} lessons
                  </span>
                </div>

                {/* Footer */}
                <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-100 mt-5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-gray-900">{course.price}</span>
                    <span className="text-sm text-gray-400 line-through">{course.originalPrice}</span>
                  </div>
                  <Link
                    to="/course-details"
                    className="group/btn inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-indigo-600 bg-indigo-50 rounded-lg transition-all duration-300 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 hover:text-white hover:shadow-md hover:shadow-indigo-200/60 hover:-translate-y-0.5 active:scale-95"
                  >
                    View Course
                    <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-12 flex items-center justify-center gap-2">
          <button
            type="button"
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 bg-white transition-all duration-300 hover:border-indigo-300 hover:text-indigo-600 hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed"
            disabled
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {[1, 2, 3, 4, 5].map((page) => (
            <button
              key={page}
              type="button"
              className={`w-10 h-10 flex items-center justify-center rounded-lg text-sm font-semibold transition-all duration-300 ${
                page === 1
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-200/60"
                  : "border border-gray-200 text-gray-600 bg-white hover:border-indigo-300 hover:text-indigo-600 hover:-translate-y-0.5"
              }`}
            >
              {page}
            </button>
          ))}

          <span className="w-10 h-10 flex items-center justify-center text-gray-400 text-sm">…</span>

          <button
            type="button"
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 bg-white transition-all duration-300 hover:border-indigo-300 hover:text-indigo-600 hover:-translate-y-0.5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}