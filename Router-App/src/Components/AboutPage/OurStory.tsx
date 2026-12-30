export default function OurStory() {
  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-20">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl -translate-y-1/2" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left visual */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-500 to-purple-600 p-8 shadow-2xl shadow-indigo-300/40 transition-transform duration-500 hover:-translate-y-1">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent_60%)]" />
              <div className="relative space-y-4">
                {[
                  { year: "2019", title: "The beginning", text: "Started with 3 courses and 50 students." },
                  { year: "2021", title: "First milestone", text: "Reached 5,000 active learners worldwide." },
                  { year: "2023", title: "Global expansion", text: "Launched in 40+ countries with 120 instructors." },
                  { year: "2025", title: "Today", text: "15,000+ students and 250+ courses and growing." },
                ].map((item) => (
                  <div key={item.year} className="flex gap-4 items-start rounded-xl bg-white/10 backdrop-blur-sm p-4 transition-all duration-300 hover:bg-white/20">
                    <div className="shrink-0 px-2.5 py-1 text-xs font-bold text-indigo-700 bg-white rounded-lg">
                      {item.year}
                    </div>
                    <div className="text-white">
                      <div className="text-sm font-semibold">{item.title}</div>
                      <div className="text-xs text-indigo-100 mt-0.5">{item.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -right-4 md:-right-8 bg-white rounded-2xl shadow-xl shadow-indigo-200/60 p-4 border border-gray-100 transition-transform duration-300 hover:scale-105">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">Growing fast</div>
                  <div className="text-xs text-gray-500">+250% since 2023</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right content */}
          <div className="order-1 lg:order-2">
            <span className="inline-block px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full mb-4">
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              From a small idea to a
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> global community</span>
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Academia started in 2019 with a simple belief: quality education
              shouldn't be limited by geography or cost. What began as three
              instructors teaching a handful of students has grown into a global
              platform serving over 15,000 learners.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              We've stayed true to our roots — every course is built by real
              practitioners, tested with real students, and refined continuously
              based on what actually helps people land jobs and grow careers.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { value: "15K+", label: "Students taught" },
                { value: "40+", label: "Countries reached" },
                { value: "250+", label: "Courses published" },
                { value: "98%", label: "Satisfaction rate" },
              ].map((stat) => (
                <div key={stat.label} className="group rounded-xl border border-gray-100 bg-gray-50 p-4 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50/50 hover:-translate-y-0.5">
                  <div className="text-2xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-indigo-600">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}