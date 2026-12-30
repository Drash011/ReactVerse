import { Link } from "react-router";

export default function InstructorsHero() {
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
            <span className="text-gray-800 font-medium">Instructors</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight">
            Meet our
            <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              expert instructors
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Learn from 120+ industry professionals who've worked at the world's
            top companies and are passionate about sharing what they know.
          </p>

          {/* Quick stats */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm text-gray-600">
            {[
              { value: "120+", label: "Instructors" },
              { value: "250+", label: "Courses" },
              { value: "4.9★", label: "Avg rating" },
              { value: "15K+", label: "Students taught" },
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