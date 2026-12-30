export default function InstructorTestimonials() {
  const testimonials = [
    {
      quote:
        "Teaching on Academia has been life-changing. I reached students I never could have on my own, and the support team handles everything so I can focus on creating great content.",
      name: "Sarah Mitchell",
      role: "Web Development Instructor",
      courses: 6,
      initials: "SM",
      color: "from-indigo-500 to-purple-600",
    },
    {
      quote:
        "The revenue share is fair, the platform is reliable, and the community is supportive. It's the best decision I made for my teaching career.",
      name: "Raj Patel",
      role: "Data Science Instructor",
      courses: 9,
      initials: "RP",
      color: "from-blue-500 to-cyan-600",
    },
    {
      quote:
        "From course creation to marketing, everything is streamlined. I launched my first course in 3 weeks and had 500 students in the first month.",
      name: "Jessica Lee",
      role: "Design Instructor",
      courses: 4,
      initials: "JL",
      color: "from-pink-500 to-rose-600",
    },
  ];

  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full mb-4">
            Instructor Stories
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Hear from our <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">instructors</span>
          </h2>
          <p className="mt-4 text-gray-600">
            Real stories from educators who've built successful courses on our
            platform.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="group relative bg-gray-50 rounded-2xl border border-gray-100 p-7 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-indigo-100 hover:-translate-y-1.5 hover:border-indigo-200 hover:bg-white"
            >
              <svg className="w-8 h-8 text-indigo-200 transition-colors duration-300 group-hover:text-indigo-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
              </svg>

              <p className="mt-4 text-sm text-gray-700 leading-relaxed">
                "{t.quote}"
              </p>

              <div className="mt-6 flex items-center gap-3 pt-5 border-t border-gray-200">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold shadow-md transition-transform duration-300 group-hover:scale-110`}>
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{t.name}</div>
                  <div className="text-xs text-gray-500">
                    {t.role} · {t.courses} courses
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}