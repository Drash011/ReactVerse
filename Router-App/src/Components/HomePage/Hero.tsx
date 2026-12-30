import { Link } from "react-router";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Decorative blobs */}
      <div className="absolute top-0 -left-20 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-purple-200/40 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-100/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full mb-6 hover:bg-indigo-200 transition-colors duration-300">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
              New batches starting soon
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight">
              Learn skills that
              <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                shape your future
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Join thousands of learners mastering new skills with expert
              instructors, hands-on projects, and a supportive community — all at
              your own pace.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start">
              <Link
                to="/enroll"
                className="group relative inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg shadow-indigo-300/50 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-400/60 hover:-translate-y-0.5 active:scale-95 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="relative z-10 flex items-center gap-2">
                  Get Started Free
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Link>
              <Link
                to="/courses"
                className="group inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-gray-800 bg-white border border-gray-200 rounded-xl shadow-sm transition-all duration-300 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-md hover:-translate-y-0.5 active:scale-95"
              >
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Browse Courses
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0">
              {[
                { value: "15K+", label: "Students" },
                { value: "250+", label: "Courses" },
                { value: "98%", label: "Satisfaction" },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left group cursor-default">
                  <div className="text-2xl md:text-3xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-indigo-600">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative hidden lg:block">
            <div className="relative w-full h-[480px]">
              {/* Main card */}
              <div className="absolute top-8 left-8 right-8 bottom-8 bg-white rounded-3xl shadow-2xl shadow-indigo-200/50 border border-gray-100 p-6 transition-transform duration-500 hover:-translate-y-2">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500" />
                  <div>
                    <div className="h-3 w-24 bg-gray-200 rounded-full" />
                    <div className="h-2 w-16 bg-gray-100 rounded-full mt-2" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-32 rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
                    <svg className="w-16 h-16 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                      <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div className="h-2.5 w-3/4 bg-gray-200 rounded-full" />
                  <div className="h-2.5 w-1/2 bg-gray-100 rounded-full" />
                </div>
              </div>

              {/* Floating badge 1 */}
              <div className="absolute top-0 right-0 bg-white rounded-2xl shadow-xl shadow-indigo-200/60 p-4 border border-gray-100 transition-transform duration-300 hover:scale-105">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-green-100 flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-900">Certified</div>
                    <div className="text-[10px] text-gray-500">Upon completion</div>
                  </div>
                </div>
              </div>

              {/* Floating badge 2 */}
              <div className="absolute bottom-4 left-0 bg-white rounded-2xl shadow-xl shadow-indigo-200/60 p-4 border border-gray-100 transition-transform duration-300 hover:scale-105">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 border-2 border-white" />
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-white" />
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 border-2 border-white" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-900">15K+ learners</div>
                    <div className="text-[10px] text-gray-500">joined this month</div>
                  </div>
                </div>
              </div>

              {/* Floating rating badge */}
              <div className="absolute bottom-16 right-2 bg-white rounded-2xl shadow-xl shadow-indigo-200/60 p-3 border border-gray-100 transition-transform duration-300 hover:scale-105">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <svg key={i} className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <div className="text-[10px] text-gray-500 mt-1">4.9 / 5.0 rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}