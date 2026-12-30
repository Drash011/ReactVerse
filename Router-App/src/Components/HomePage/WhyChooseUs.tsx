export default function WhyChooseUs() {
  const features = [
    { title: "Learn at your pace", description: "Access course materials anytime, anywhere, and revisit lessons whenever you need." },
    { title: "Industry-aligned curriculum", description: "Courses designed with input from top employers to keep you job-ready." },
    { title: "1-on-1 mentorship", description: "Get personalized guidance from experienced professionals throughout your journey." },
    { title: "Lifetime access", description: "Once enrolled, you keep access to course materials forever — no expiry." },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-24">
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left visual */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-500 to-purple-600 p-8 shadow-2xl shadow-indigo-300/40 transition-transform duration-500 hover:-translate-y-1">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent_60%)]" />
              <div className="relative grid grid-cols-2 gap-4">
                {[
                  { value: "15K+", label: "Active Students" },
                  { value: "250+", label: "Expert Courses" },
                  { value: "120+", label: "Instructors" },
                  { value: "98%", label: "Success Rate" },
                ].map((item) => (
                  <div key={item.label} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-white transition-all duration-300 hover:bg-white/20">
                    <div className="text-2xl md:text-3xl font-bold">{item.value}</div>
                    <div className="text-xs mt-1 text-indigo-100">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -right-4 md:-right-8 bg-white rounded-2xl shadow-xl shadow-indigo-200/60 p-4 border border-gray-100 transition-transform duration-300 hover:scale-105">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">Verified Certificate</div>
                  <div className="text-xs text-gray-500">Industry recognized</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right content */}
          <div className="order-1 lg:order-2">
            <span className="inline-block px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full mb-4">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              Learning that actually
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> works</span>
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              We've helped thousands of learners transform their careers with a
              proven, results-driven approach to online education.
            </p>

            <div className="mt-8 space-y-5">
              {features.map((feature, index) => (
                <div key={feature.title} className="group flex items-start gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center transition-all duration-300 group-hover:bg-indigo-600 group-hover:text-white group-hover:scale-110">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-900 transition-colors duration-300 group-hover:text-indigo-600">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}