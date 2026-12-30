import { Link } from "react-router";

export default function InstructorGrid() {
  const instructors = [
    {
      name: "David Kim",
      role: "Senior Software Engineer",
      company: "Google",
      bio: "10+ years building scalable web apps. Passionate about teaching modern JavaScript and React to the next generation of developers.",
      courses: 12,
      students: "8.2k",
      rating: 4.9,
      reviews: "3.1k",
      initials: "DK",
      color: "from-indigo-500 to-purple-600",
      specialties: ["React", "Node.js", "TypeScript"],
    },
    {
      name: "Lisa Wang",
      role: "Data Scientist",
      company: "Meta",
      bio: "Turning data into insights for 8 years. Teaches Python, ML, and statistics with a focus on real-world projects.",
      courses: 8,
      students: "6.4k",
      rating: 4.8,
      reviews: "2.4k",
      initials: "LW",
      color: "from-blue-500 to-cyan-600",
      specialties: ["Python", "Machine Learning", "SQL"],
    },
    {
      name: "James Park",
      role: "Design Lead",
      company: "Airbnb",
      bio: "Product designer with a love for clean UX. Here to help you build portfolios that actually get you hired.",
      courses: 10,
      students: "9.1k",
      rating: 4.9,
      reviews: "4.2k",
      initials: "JP",
      color: "from-pink-500 to-rose-600",
      specialties: ["UI Design", "Figma", "Prototyping"],
    },
    {
      name: "Anna Torres",
      role: "Product Manager",
      company: "Amazon",
      bio: "Shipped products used by millions. Teaches product strategy, roadmapping, and working with cross-functional teams.",
      courses: 6,
      students: "4.8k",
      rating: 4.8,
      reviews: "1.9k",
      initials: "AT",
      color: "from-orange-500 to-amber-600",
      specialties: ["Product", "Strategy", "Analytics"],
    },
    {
      name: "Marcus Reid",
      role: "Marketing Director",
      company: "HubSpot",
      bio: "Growth marketer with 12 years of experience. Specializes in SEO, content strategy, and performance marketing.",
      courses: 7,
      students: "5.3k",
      rating: 4.7,
      reviews: "2.1k",
      initials: "MR",
      color: "from-green-500 to-emerald-600",
      specialties: ["SEO", "Content", "Ads"],
    },
    {
      name: "Sofia Chen",
      role: "Photographer",
      company: "Freelance",
      bio: "Award-winning photographer and educator. Teaches composition, lighting, and editing for mobile and DSLR.",
      courses: 5,
      students: "3.7k",
      rating: 4.9,
      reviews: "1.6k",
      initials: "SC",
      color: "from-violet-500 to-purple-600",
      specialties: ["Photography", "Lightroom", "Editing"],
    },
    {
      name: "Ethan Brooks",
      role: "Cloud Architect",
      company: "Microsoft",
      bio: "AWS & Azure certified architect. Teaches cloud fundamentals, DevOps, and infrastructure as code.",
      courses: 9,
      students: "7.2k",
      rating: 4.8,
      reviews: "2.8k",
      initials: "EB",
      color: "from-cyan-500 to-blue-600",
      specialties: ["AWS", "DevOps", "Docker"],
    },
    {
      name: "Priya Sharma",
      role: "ML Engineer",
      company: "Netflix",
      bio: "Building recommendation systems at scale. Teaches deep learning, NLP, and model deployment.",
      courses: 6,
      students: "4.1k",
      rating: 4.9,
      reviews: "1.7k",
      initials: "PS",
      color: "from-teal-500 to-green-600",
      specialties: ["Deep Learning", "NLP", "PyTorch"],
    },
    {
      name: "Oliver Grant",
      role: "Business Coach",
      company: "Ex-McKinsey",
      bio: "Consultant turned coach. Teaches business strategy, finance, and how to launch your first venture.",
      courses: 4,
      students: "2.6k",
      rating: 4.7,
      reviews: "980",
      initials: "OG",
      color: "from-amber-500 to-orange-600",
      specialties: ["Strategy", "Finance", "Startups"],
    },
  ];

  return (
    <section className="bg-gray-50 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Results header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-8">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              All Instructors <span className="text-gray-400 font-normal">(120)</span>
            </h2>
            <p className="mt-1 text-sm text-gray-500">Showing 1–9 of 120 instructors</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Sort by:</span>
            <select className="px-3.5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg cursor-pointer transition-all duration-300 hover:border-indigo-300 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/30">
              <option>Top Rated</option>
              <option>Most Students</option>
              <option>Most Courses</option>
              <option>Newest</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {instructors.map((inst) => (
            <article
              key={inst.name}
              className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-indigo-100 hover:-translate-y-1.5 hover:border-indigo-200 cursor-pointer flex flex-col"
            >
              {/* Header band */}
              <div className={`relative h-24 bg-gradient-to-br ${inst.color} overflow-hidden`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.25),transparent_60%)]" />
                <div className="absolute top-4 right-4 px-2.5 py-1 text-xs font-semibold text-white bg-white/20 backdrop-blur-sm rounded-full">
                  {inst.company}
                </div>
              </div>

              {/* Avatar (overlapping) */}
              <div className="relative px-6">
                <div className={`-mt-10 w-20 h-20 rounded-2xl bg-gradient-to-br ${inst.color} flex items-center justify-center text-white text-2xl font-bold border-4 border-white shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:rotate-3`}>
                  {inst.initials}
                </div>
              </div>

              {/* Body */}
              <div className="px-6 pb-6 pt-3 flex flex-col flex-1">
                <h3 className="text-lg font-semibold text-gray-900 transition-colors duration-300 group-hover:text-indigo-600">
                  {inst.name}
                </h3>
                <p className="text-sm text-gray-500 mt-0.5">{inst.role}</p>

                <p className="mt-3 text-sm text-gray-600 leading-relaxed line-clamp-3">
                  {inst.bio}
                </p>

                {/* Specialties */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {inst.specialties.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium text-indigo-700 bg-indigo-50 rounded-md transition-colors duration-300 group-hover:bg-indigo-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="mt-4 grid grid-cols-3 gap-2 py-3 border-y border-gray-100">
                  <div className="text-center">
                    <div className="text-sm font-bold text-gray-900">{inst.courses}</div>
                    <div className="text-[10px] uppercase tracking-wide text-gray-500">Courses</div>
                  </div>
                  <div className="text-center border-x border-gray-100">
                    <div className="text-sm font-bold text-gray-900">{inst.students}</div>
                    <div className="text-[10px] uppercase tracking-wide text-gray-500">Students</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-sm font-bold text-gray-900">
                      {inst.rating}
                      <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                    <div className="text-[10px] uppercase tracking-wide text-gray-500">Rating</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-auto pt-4 flex items-center gap-2">
                  <Link
                    to="/instructor-profile"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-indigo-600 bg-indigo-50 rounded-lg transition-all duration-300 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 hover:text-white hover:shadow-md hover:shadow-indigo-200/60 hover:-translate-y-0.5 active:scale-95"
                  >
                    View Profile
                    <svg className="w-3.5 h-3.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                  <button
                    type="button"
                    aria-label="Follow instructor"
                    className="shrink-0 w-10 h-10 rounded-lg border border-gray-200 text-gray-500 flex items-center justify-center transition-all duration-300 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50 hover:-translate-y-0.5 active:scale-95"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-12 flex items-center justify-center gap-2">
          <button
            type="button"
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 bg-white transition-all duration-300 hover:border-indigo-300 hover:text-indigo-600 hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed"
            disabled
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {[1, 2, 3, 4, 5].map((page) => (
            <button
              key={page}
              type="button"
              className={`w-10 h-10 flex items-center justify-center rounded-lg text-sm font-semibold transition-all duration-300 ${
                page === 1
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-200/60"
                  : "border border-gray-200 text-gray-600 bg-white hover:border-indigo-300 hover:text-indigo-600 hover:-translate-y-0.5"
              }`}
            >
              {page}
            </button>
          ))}

          <span className="w-10 h-10 flex items-center justify-center text-gray-400 text-sm">…</span>

          <button
            type="button"
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 bg-white transition-all duration-300 hover:border-indigo-300 hover:text-indigo-600 hover:-translate-y-0.5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}