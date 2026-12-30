export default function Testimonials() {
  const testimonials = [
    {
      quote:
        "Academia completely changed my career trajectory. I went from zero coding knowledge to landing a developer role in 6 months.",
      name: "Sarah Johnson",
      role: "Frontend Developer at Google",
      initials: "SJ",
      color: "from-indigo-500 to-purple-500",
    },
    {
      quote:
        "The instructors are phenomenal. They don't just teach theory — they show you how things work in the real world. Worth every penny.",
      name: "Michael Chen",
      role: "Data Analyst at Microsoft",
      initials: "MC",
      color: "from-blue-500 to-cyan-500",
    },
    {
      quote:
        "The community and mentorship made all the difference. Whenever I got stuck, someone was always there to help. Highly recommend.",
      name: "Emily Rodriguez",
      role: "UX Designer at Airbnb",
      initials: "ER",
      color: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <section className="bg-gray-50 py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Loved by <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">thousands</span> of learners
          </h2>
          <p className="mt-4 text-gray-600">
            Don't just take our word for it — here's what our students have to say.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="group relative bg-white rounded-2xl border border-gray-100 p-7 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-indigo-100 hover:-translate-y-1.5 hover:border-indigo-200"
            >
              {/* Quote icon */}
              <svg className="w-8 h-8 text-indigo-100 transition-colors duration-300 group-hover:text-indigo-200" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
              </svg>

              <p className="mt-4 text-sm text-gray-700 leading-relaxed">
                "{t.quote}"
              </p>

              {/* Stars */}
              <div className="mt-5 flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Author */}
              <div className="mt-5 flex items-center gap-3 pt-5 border-t border-gray-100">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold shadow-md transition-transform duration-300 group-hover:scale-110`}>
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}