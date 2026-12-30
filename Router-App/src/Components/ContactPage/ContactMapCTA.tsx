export default function ContactMapCTA() {
  return (
    <section className="bg-white">
      {/* Map / Office visual */}
      <div className="relative h-64 md:h-80 bg-gradient-to-br from-indigo-100 via-indigo-50 to-purple-100 overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-indigo-300 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-purple-300 rounded-full blur-3xl" />
        </div>

        {/* Grid lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#6366f1" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Pin */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative group">
            <div className="absolute -inset-6 bg-indigo-500/20 rounded-full animate-ping" />
            <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-xl shadow-indigo-300/60 transition-transform duration-300 group-hover:scale-110">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Office card overlay */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl shadow-indigo-200/60 border border-white p-5 transition-transform duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900">Academia HQ</div>
                <div className="text-xs text-gray-500">123 Learning St, San Francisco, CA 94102</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA strip */}
      <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Looking for quick answers?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-indigo-100">
            Check our help center or browse the FAQ — most questions are answered there.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="/faq"
              className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-indigo-700 bg-white rounded-xl shadow-lg shadow-indigo-900/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
            >
              Visit Help Center
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a
              href="/faq"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white border border-white/30 rounded-xl backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/50 hover:-translate-y-0.5 active:scale-95"
            >
              Browse FAQ
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}