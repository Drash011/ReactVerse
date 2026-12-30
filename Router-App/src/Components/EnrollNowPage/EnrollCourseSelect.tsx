export default function EnrollCourseSelect() {
  const courses = [
    {
      title: "Full-Stack Web Development",
      category: "Development",
      duration: "12 weeks",
      level: "Intermediate",
      rating: 4.9,
      price: "$89",
      originalPrice: "$149",
      gradient: "from-indigo-500 to-purple-600",
      selected: true,
      bestseller: true,
    },
    {
      title: "Data Science & Machine Learning",
      category: "Data Science",
      duration: "14 weeks",
      level: "Advanced",
      rating: 4.8,
      price: "$99",
      originalPrice: "$179",
      gradient: "from-blue-500 to-cyan-600",
      selected: false,
      bestseller: true,
    },
    {
      title: "UI/UX Design Masterclass",
      category: "Design",
      duration: "8 weeks",
      level: "Beginner",
      rating: 4.9,
      price: "$69",
      originalPrice: "$119",
      gradient: "from-pink-500 to-rose-600",
      selected: false,
      bestseller: false,
    },
  ];

  return (
    <section className="bg-white py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
            Choose your <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">course</span>
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            You can change or add more courses later from your dashboard.
          </p>
        </div>

        <div className="space-y-4">
          {courses.map((course) => (
            <label
              key={course.title}
              className={`group relative block bg-white rounded-2xl border-2 p-5 cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-indigo-100 hover:-translate-y-0.5 ${
                course.selected
                  ? "border-indigo-500 shadow-md shadow-indigo-100"
                  : "border-gray-200 hover:border-indigo-200"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {/* Radio indicator */}
                <div className="shrink-0">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                    course.selected
                      ? "border-indigo-600 bg-indigo-600"
                      : "border-gray-300 group-hover:border-indigo-400"
                  }`}>
                    {course.selected && (
                      <div className="w-2 h-2 rounded-full bg-white" />
                    )}
                  </div>
                </div>

                {/* Gradient thumbnail */}
                <div className={`shrink-0 w-full sm:w-24 h-20 rounded-xl bg-gradient-to-br ${course.gradient} flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-105`}>
                  <svg className="w-8 h-8 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                      {course.category}
                    </span>
                    {course.bestseller && (
                      <span className="text-xs font-bold text-gray-900 bg-yellow-400 px-2 py-0.5 rounded-md">
                        Bestseller
                      </span>
                    )}
                  </div>
                  <h3 className={`mt-1.5 text-base font-semibold transition-colors duration-300 ${
                    course.selected ? "text-indigo-600" : "text-gray-900 group-hover:text-indigo-600"
                  }`}>
                    {course.title}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {course.rating}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      {course.level}
                    </span>
                  </div>
                </div>

                {/* Price */}
                <div className="shrink-0 text-right">
                  <div className="text-xl font-bold text-gray-900">{course.price}</div>
                  <div className="text-xs text-gray-400 line-through">{course.originalPrice}</div>
                </div>
              </div>
            </label>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-gray-500">
          Looking for something else?{" "}
          <a href="/courses" className="font-semibold text-indigo-600 transition-colors duration-300 hover:text-indigo-700 hover:underline underline-offset-2">
            Browse all 250+ courses
          </a>
        </p>
      </div>
    </section>
  );
}