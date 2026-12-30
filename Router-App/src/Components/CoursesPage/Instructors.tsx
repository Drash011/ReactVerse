import { Link } from "react-router";

export default function Instructors() {
  const instructors = [
    { name: "David Kim", role: "Senior Engineer @ Google", courses: 12, students: "8.2k", initials: "DK", color: "from-indigo-500 to-purple-600" },
    { name: "Lisa Wang", role: "Data Scientist @ Meta", courses: 8, students: "6.4k", initials: "LW", color: "from-blue-500 to-cyan-600" },
    { name: "James Park", role: "Design Lead @ Airbnb", courses: 10, students: "9.1k", initials: "JP", color: "from-pink-500 to-rose-600" },
    { name: "Anna Torres", role: "Product Manager @ Amazon", courses: 6, students: "4.8k", initials: "AT", color: "from-orange-500 to-amber-600" },
  ];

  return (
    <section className="bg-gray-50 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <span className="inline-block px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full mb-4">
              Our Experts
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              Learn from <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">industry leaders</span>
            </h2>
            <p className="mt-3 text-gray-600 max-w-xl">
              Our instructors bring years of real-world experience from the
              world's top companies.
            </p>
          </div>
          <Link
            to="/instructors"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition-colors duration-300 hover:text-indigo-700"
          >
            View all instructors
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {instructors.map((inst) => (
            <div
              key={inst.name}
              className="group bg-white rounded-2xl border border-gray-100 p-6 text-center shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-indigo-100 hover:-translate-y-1.5 hover:border-indigo-200"
            >
              <div className={`mx-auto w-20 h-20 rounded-full bg-gradient-to-br ${inst.color} flex items-center justify-center text-white text-2xl font-bold shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl`}>
                {inst.initials}
              </div>
              <h3 className="mt-4 text-base font-semibold text-gray-900 transition-colors duration-300 group-hover:text-indigo-600">
                {inst.name}
              </h3>
              <p className="mt-1 text-sm text-gray-500">{inst.role}</p>

              <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-600">
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  {inst.courses} courses
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  {inst.students}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}