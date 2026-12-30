import { Link } from "react-router";

export default function BecomeInstructor() {
  const benefits = [
    {
      title: "Earn competitive revenue",
      description: "Get paid for every student you teach with transparent, fair revenue sharing.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: "from-green-500 to-emerald-600",
    },
    {
      title: "Reach global learners",
      description: "Share your knowledge with 15,000+ motivated students across 40+ countries.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: "from-blue-500 to-cyan-600",
    },
    {
      title: "Full creative control",
      description: "Design your courses, set your schedule, and teach the way you want.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
        </svg>
      ),
      color: "from-purple-500 to-pink-600",
    },
    {
      title: "Dedicated support",
      description: "Get help from our team with course creation, marketing, and student engagement.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      color: "from-orange-500 to-amber-600",
    },
  ];

  return (
    <section className="bg-gray-50 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div>
            <span className="inline-block px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full mb-4">
              Teach with us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              Share your expertise.
              <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Inspire thousands.
              </span>
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Join our growing community of instructors and turn your knowledge
              into a thriving online course. We handle the platform — you focus
              on teaching.
            </p>

            <div className="mt-8 space-y-5">
              {benefits.map((b) => (
                <div key={b.title} className="group flex items-start gap-4">
                  <div className={`shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br ${b.color} text-white flex items-center justify-center shadow-md transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg`}>
                    {b.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-900 transition-colors duration-300 group-hover:text-indigo-600">
                      {b.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600 leading-relaxed">
                      {b.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                to="/become-instructor"
                className="group/btn relative inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg shadow-indigo-300/50 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-400/60 hover:-translate-y-0.5 active:scale-95 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
                <span className="relative z-10 flex items-center gap-2">
                  Become an Instructor
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Link>
              <Link
                to="/instructor-handbook"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-gray-800 bg-white border border-gray-200 rounded-xl shadow-sm transition-all duration-300 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-md hover:-translate-y-0.5 active:scale-95"
              >
                Read Handbook
              </Link>
            </div>
          </div>

          {/* Right visual */}
          <div className="relative">
            <div className="relative rounded-3xl bg-white border border-gray-100 shadow-xl shadow-indigo-100/60 p-6 transition-transform duration-500 hover:-translate-y-1">
              {/* Fake stats header */}
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm font-semibold text-gray-900">Instructor Dashboard</div>
                <span className="px-2 py-0.5 text-[10px] font-bold text-green-700 bg-green-100 rounded-full">
                  LIVE
                </span>
              </div>

              <div className="space-y-3">
                {[
                  { label: "Total Earnings", value: "$12,480", change: "+18%", color: "text-green-600 bg-green-50" },
                  { label: "Active Students", value: "1,247", change: "+9%", color: "text-blue-600 bg-blue-50" },
                  { label: "Avg Course Rating", value: "4.9", change: "+0.2", color: "text-indigo-600 bg-indigo-50" },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between p-3.5 rounded-xl border border-gray-100 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50/40 group">
                    <div>
                      <div className="text-xs text-gray-500">{row.label}</div>
                      <div className="text-lg font-bold text-gray-900 mt-0.5">{row.value}</div>
                    </div>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-md ${row.color} transition-transform duration-300 group-hover:scale-105`}>
                      {row.change}
                    </span>
                  </div>
                ))}
              </div>

              {/* Fake chart */}
              <div className="mt-4 p-4 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100">
                <div className="text-xs font-semibold text-gray-700 mb-3">Enrollments (last 6 months)</div>
                <div className="flex items-end justify-between gap-2 h-20">
                  {[40, 65, 50, 80, 70, 95].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-indigo-500 to-purple-400 transition-all duration-300 hover:from-indigo-600 hover:to-purple-500"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-5 -left-4 md:-left-6 bg-white rounded-2xl shadow-xl shadow-indigo-200/60 p-4 border border-gray-100 transition-transform duration-300 hover:scale-105">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-green-100 flex items-center justify-center">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-900">Payout on time</div>
                  <div className="text-[10px] text-gray-500">Every month</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}