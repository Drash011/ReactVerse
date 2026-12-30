import { Link } from "react-router";

export default function EnrollHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 border-b border-gray-100">
      <div className="absolute top-0 -left-20 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-purple-200/40 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="max-w-3xl mx-auto text-center">
          <nav className="inline-flex items-center gap-2 text-sm text-gray-500 mb-5">
            <Link to="/" className="transition-colors duration-300 hover:text-indigo-600">
              Home
            </Link>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-gray-800 font-medium">Enroll</span>
          </nav>

          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
            Limited time — 40% off all courses
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight">
            Start learning
            <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              in under 2 minutes
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Choose your course, create an account, and get instant access — no
            contracts, no commitments, and a 7-day money-back guarantee.
          </p>

          {/* Step indicator */}
          <div className="mt-10 flex items-center justify-center">
            <div className="flex items-center gap-2 sm:gap-3">
              {[
                { num: "1", label: "Choose course" },
                { num: "2", label: "Your details" },
                { num: "3", label: "Payment" },
              ].map((step, i) => (
                <div key={step.num} className="flex items-center gap-2 sm:gap-3">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                      i === 0
                        ? "bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-300/60"
                        : "bg-white text-gray-400 border border-gray-200"
                    }`}>
                      {step.num}
                    </div>
                    <span className={`text-xs sm:text-sm font-medium transition-colors duration-300 ${
                      i === 0 ? "text-gray-900" : "text-gray-500"
                    }`}>
                      {step.label}
                    </span>
                  </div>
                  {i < 2 && (
                    <div className="w-8 sm:w-12 h-px bg-gray-300" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}