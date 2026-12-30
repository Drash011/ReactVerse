export default function OurTeam() {
  const team = [
    {
      name: "Alex Morgan",
      role: "Founder & CEO",
      bio: "Former Google engineer with a passion for making education accessible to all.",
      initials: "AM",
      color: "from-indigo-500 to-purple-600",
    },
    {
      name: "Priya Shah",
      role: "Chief Learning Officer",
      bio: "15 years in education. Designs our curriculum to maximize real-world outcomes.",
      initials: "PS",
      color: "from-blue-500 to-cyan-600",
    },
    {
      name: "Marcus Chen",
      role: "Head of Product",
      bio: "Builds the platform that makes learning seamless across all devices.",
      initials: "MC",
      color: "from-pink-500 to-rose-600",
    },
    {
      name: "Elena Rossi",
      role: "Head of Community",
      bio: "Fosters our global learning community and student success programs.",
      initials: "ER",
      color: "from-orange-500 to-amber-600",
    },
  ];

  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full mb-4">
            Our Team
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            The people behind
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> Academia</span>
          </h2>
          <p className="mt-4 text-gray-600">
            A small, dedicated team building the future of online education.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <div
              key={member.name}
              className="group bg-white rounded-2xl border border-gray-100 p-6 text-center shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-indigo-100 hover:-translate-y-1.5 hover:border-indigo-200 cursor-default"
            >
              <div className={`mx-auto w-24 h-24 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-white text-2xl font-bold shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                {member.initials}
              </div>
              <h3 className="mt-4 text-base font-semibold text-gray-900 transition-colors duration-300 group-hover:text-indigo-600">
                {member.name}
              </h3>
              <p className="mt-0.5 text-sm text-indigo-600">{member.role}</p>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                {member.bio}
              </p>

              <div className="mt-4 flex items-center justify-center gap-2">
                {["twitter", "linkedin"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    aria-label={social}
                    className="w-8 h-8 rounded-lg bg-gray-50 text-gray-500 flex items-center justify-center transition-all duration-300 hover:bg-indigo-600 hover:text-white hover:-translate-y-0.5 hover:shadow-md hover:shadow-indigo-200/60"
                  >
                    {social === "twitter" ? (
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    ) : (
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    )}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}