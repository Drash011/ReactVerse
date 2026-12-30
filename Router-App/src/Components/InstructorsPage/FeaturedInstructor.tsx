import { Link } from "react-router";

export default function FeaturedInstructor() {
  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-20">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl -translate-y-1/2" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full mb-4">
            Instructor of the Month
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Spotlight <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">instructor</span>
          </h2>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="group relative bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 rounded-3xl overflow-hidden shadow-2xl shadow-indigo-300/40 transition-all duration-500 hover:shadow-indigo-400/50 hover:-translate-y-1">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />

            <div className="relative grid md:grid-cols-5 gap-6 p-8 md:p-10 items-center">
              {/* Avatar */}
              <div className="md:col-span-2 flex justify-center">
                <div className="relative">
                  <div className="w-40 h-40 md:w-48 md:h-48 rounded-3xl bg-white/10 backdrop-blur-sm border-2 border-white/30 flex items-center justify-center text-white text-5xl md:text-6xl font-bold shadow-2xl transition-all duration-300 group-hover:scale-105 group-hover:rotate-3">
                    DK
                  </div>
                  {/* Badge */}
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1.5 text-xs font-bold text-indigo-700 bg-white rounded-full shadow-lg whitespace-nowrap">
                    ⭐ Top Rated
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="md:col-span-3 text-white text-center md:text-left">
                <h3 className="text-2xl md:text-3xl font-bold">David Kim</h3>
                <p className="mt-1 text-indigo-200 text-sm md:text-base">
                  Senior Software Engineer @ Google
                </p>

                <p className="mt-4 text-sm md:text-base text-indigo-100 leading-relaxed">
                  David has mentored over 8,000 students in React, TypeScript, and
                  modern web development. His courses are praised for their
                  hands-on approach and real-world projects that actually get
                  people hired.
                </p>

                {/* Stats */}
                <div className="mt-6 grid grid-cols-3 gap-4 max-w-md mx-auto md:mx-0">
                  {[
                    { value: "8.2k", label: "Students" },
                    { value: "12", label: "Courses" },
                    { value: "4.9★", label: "Rating" },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center md:text-left">
                      <div className="text-xl md:text-2xl font-bold">{stat.value}</div>
                      <div className="text-xs text-indigo-200">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-col sm:flex-row items-center gap-3 justify-center md:justify-start">
                  <Link
                    to="/instructor-profile"
                    className="group/btn inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-indigo-700 bg-white rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
                  >
                    View Profile
                    <svg className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                  <Link
                    to="/courses"
                    className="group/btn inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white border border-white/30 rounded-xl backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/50 hover:-translate-y-0.5 active:scale-95"
                  >
                    Browse Courses
                    <svg className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}