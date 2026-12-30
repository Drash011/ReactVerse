export default function CoursesFAQ() {
  const faqs = [
    {
      q: "How do I choose the right course?",
      a: "Browse by category, level, or use our learning paths. Not sure? Talk to an advisor for a personalized recommendation.",
    },
    {
      q: "Do I get a certificate after completing a course?",
      a: "Yes — every course includes a verified certificate of completion that you can share on LinkedIn and your resume.",
    },
    {
      q: "Can I access courses on mobile?",
      a: "Absolutely. All courses are fully responsive and available on any device, plus offline downloads on our mobile app.",
    },
    {
      q: "What is your refund policy?",
      a: "We offer a 7-day money-back guarantee on all courses. If you're not satisfied, contact support for a full refund.",
    },
    {
      q: "Do I need prior experience to enroll?",
      a: "It depends on the course. Each course page clearly states the required level and prerequisites, if any.",
    },
    {
      q: "How long do I have access to a course?",
      a: "Once you enroll, you have lifetime access — including all future updates to that course.",
    },
  ];

  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full mb-4">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Questions? <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">We've got answers</span>
          </h2>
          <p className="mt-4 text-gray-600">
            Everything you need to know about our courses and enrollment.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group bg-gray-50 rounded-2xl border border-gray-100 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50/40 open:bg-white open:border-indigo-200 open:shadow-lg open:shadow-indigo-100"
            >
              <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none">
                <span className="text-base font-semibold text-gray-900 transition-colors duration-300 group-hover:text-indigo-600 group-open:text-indigo-600">
                  {faq.q}
                </span>
                <span className="shrink-0 w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-500 transition-all duration-300 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 group-open:bg-indigo-600 group-open:text-white group-open:border-indigo-600 group-open:rotate-45">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </summary>
              <div className="px-6 pb-5 -mt-1">
                <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}