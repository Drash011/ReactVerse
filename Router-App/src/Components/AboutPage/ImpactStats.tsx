export default function ImpactStats() {
  const stats = [
    { value: "15,000+", label: "Students taught", description: "Across 40+ countries" },
    { value: "250+", label: "Courses published", description: "In 6 categories" },
    { value: "4.9/5", label: "Average rating", description: "From 20K+ reviews" },
    { value: "92%", label: "Completion rate", description: "Above industry average" },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 py-16 md:py-20">
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-purple-400/20 rounded-full blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.1),transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-white bg-white/15 backdrop-blur-sm rounded-full mb-4">
            Our Impact
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Numbers that <span className="text-indigo-200">matter</span>
          </h2>
          <p className="mt-4 text-indigo-100">
            Real results from real learners — here's how we're making a difference.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group relative rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-6 text-center transition-all duration-300 hover:bg-white/20 hover:-translate-y-1.5 hover:border-white/30 cursor-default"
            >
              <div className="text-3xl md:text-4xl font-bold text-white transition-transform duration-300 group-hover:scale-110">
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-semibold text-white">{stat.label}</div>
              <div className="mt-1 text-xs text-indigo-200">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}