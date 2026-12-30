import { Link } from "react-router";

export default function FeaturedCourses() {
  const courses = [
    {
      title: "Full-Stack Web Development",
      category: "Development",
      price: "$89",
      originalPrice: "$149",
      duration: "12 weeks",
      level: "Intermediate",
      rating: 4.9,
      students: "2.4k",
      gradient: "from-indigo-500 to-purple-600",
    },
    {
      title: "Data Science Fundamentals",
      category: "Data",
      price: "$79",
      originalPrice: "$129",
      duration: "10 weeks",
      level: "Beginner",
      rating: 4.8,
      students: "1.8k",
      gradient: "from-blue-500 to-cyan-600",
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
      gradient: "from-pink-500 to-rose-600",
    },
  ];

  return (
    <section className="bg-gray-50 py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <span className="inline-block px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full mb-4">
              Popular Courses
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              Featured <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">courses</span>
            </h2>
            <p className="mt-3 text-gray-600 max-w-xl">
              Hand-picked courses loved by thousands of learners worldwide.
            </p>
          </div>
          <Link
            to="/courses"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition-colors duration-300 hover:text-indigo-700"
          >
            View all courses
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div
              key={course.title}
              className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-indigo-100 hover:-translate-y-1.5 cursor-pointer"
            >
              {/* Thumbnail */}
              <div className={`relative h-44 bg-gradient-to-br ${course.gradient} overflow-hidden`}>
                <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
                <span className="absolute top-4 left-4 px-2.5 py-1 text-xs font-semibold text-white bg-white/20 backdrop-blur-sm rounded-full">
                  {course.category}
                </span>
                <span className="absolute top-4 right-4 px-2.5 py-1 text-xs font-semibold text-gray-900 bg-white rounded-full shadow-sm">
                  {course.level}
                </span>
                {/* Decorative icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-30 transition-transform duration-500 group-hover:scale-110">
                  <svg className="w-20 h-20 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
                    <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
              </div>

              {/* Body */}
              <div className="p-6">
                <div className="flex items-center gap-1 text-sm mb-2">
                  <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-semibold text-gray-900">{course.rating}</span>
                  <span className="text-gray-500">({course.students})</span>
                  <span className="mx-2 text-gray-300">•</span>
                  <span className="text-gray-500">{course.duration}</span>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 transition-colors duration-300 group-hover:text-indigo-600">
                  {course.title}
                </h3>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-gray-900">{course.price}</span>
                    <span className="text-sm text-gray-400 line-through">{course.originalPrice}</span>
                  </div>
                  <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-md">
                    Save 40%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}