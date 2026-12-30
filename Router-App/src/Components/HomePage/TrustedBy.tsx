export default function TrustedBy() {
  const logos = ["Google", "Microsoft", "Amazon", "Meta", "Netflix", "Spotify"];

  return (
    <section className="bg-white border-y border-gray-100 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold text-gray-400 uppercase tracking-widest mb-8">
          Trusted by learners from top companies
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 items-center">
          {logos.map((name) => (
            <div
              key={name}
              className="flex items-center justify-center h-12 text-gray-400 font-bold text-lg tracking-tight transition-all duration-300 hover:text-indigo-600 hover:scale-110 cursor-default grayscale hover:grayscale-0"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}