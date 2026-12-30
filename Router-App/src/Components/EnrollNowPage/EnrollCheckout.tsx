import { Link } from "react-router";

export default function EnrollCheckout() {
  return (
    <section className="bg-gray-50 py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Left: Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-indigo-100/40 p-6 sm:p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Your details</h2>
                <p className="mt-1.5 text-sm text-gray-600">
                  Already have an account?{" "}
                  <Link to="/login" className="font-semibold text-indigo-600 transition-colors duration-300 hover:text-indigo-700 hover:underline underline-offset-2">
                    Sign in
                  </Link>
                </p>
              </div>

              <form className="space-y-5">
                {/* Name row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enroll-first" className="block text-sm font-medium text-gray-700 mb-1.5">
                      First name
                    </label>
                    <input
                      id="enroll-first"
                      type="text"
                      placeholder="John"
                      className="w-full px-4 py-3 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="enroll-last" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Last name
                    </label>
                    <input
                      id="enroll-last"
                      type="text"
                      placeholder="Doe"
                      className="w-full px-4 py-3 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="enroll-email" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email address
                  </label>
                  <input
                    id="enroll-email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300 focus:bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="enroll-password" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Create a password
                  </label>
                  <input
                    id="enroll-password"
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-4 py-3 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300 focus:bg-white"
                  />
                  <p className="mt-1.5 text-xs text-gray-500">
                    Must be at least 8 characters with a number.
                  </p>
                </div>

                {/* Payment header */}
                <div className="pt-4 border-t border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Payment method</h3>

                  {/* Payment tabs (visual) */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <label className="group flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-indigo-500 bg-indigo-50 cursor-pointer transition-all duration-300">
                      <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                      <span className="text-sm font-semibold text-indigo-600">Card</span>
                    </label>
                    <label className="group flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-gray-200 bg-white cursor-pointer transition-all duration-300 hover:border-indigo-300 hover:bg-indigo-50/50">
                      <svg className="w-5 h-5 text-gray-500 group-hover:text-indigo-600 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <span className="text-sm font-semibold text-gray-700 group-hover:text-indigo-600 transition-colors duration-300">PayPal</span>
                    </label>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label htmlFor="card-number" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Card number
                      </label>
                      <div className="relative">
                        <input
                          id="card-number"
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          className="w-full pl-4 pr-12 py-3 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300 focus:bg-white"
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                          <div className="w-7 h-5 rounded bg-gradient-to-br from-blue-500 to-blue-700" />
                          <div className="w-7 h-5 rounded bg-gradient-to-br from-red-500 to-orange-500" />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="card-expiry" className="block text-sm font-medium text-gray-700 mb-1.5">
                          Expiry date
                        </label>
                        <input
                          id="card-expiry"
                          type="text"
                          placeholder="MM / YY"
                          className="w-full px-4 py-3 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label htmlFor="card-cvc" className="block text-sm font-medium text-gray-700 mb-1.5">
                          CVC
                        </label>
                        <input
                          id="card-cvc"
                          type="text"
                          placeholder="123"
                          className="w-full px-4 py-3 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="card-name" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Name on card
                      </label>
                      <input
                        id="card-name"
                        type="text"
                        placeholder="John Doe"
                        className="w-full px-4 py-3 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300 focus:bg-white"
                      />
                    </div>
                  </div>
                </div>

                <label className="flex items-start gap-2 cursor-pointer group pt-2">
                  <input
                    type="checkbox"
                    className="mt-0.5 w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500/30 transition-colors duration-200 cursor-pointer"
                  />
                  <span className="text-sm text-gray-600 transition-colors duration-300 group-hover:text-gray-900">
                    I agree to the{" "}
                    <Link to="/terms" className="text-indigo-600 hover:underline underline-offset-2">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link to="/privacy" className="text-indigo-600 hover:underline underline-offset-2">
                      Privacy Policy
                    </Link>
                  </span>
                </label>

                <button
                  type="submit"
                  className="group relative w-full inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg shadow-indigo-300/50 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-400/60 hover:-translate-y-0.5 active:scale-95 overflow-hidden"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="relative z-10 flex items-center gap-2">
                    Complete Enrollment — $89
                    <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </button>

                <p className="text-xs text-gray-500 text-center flex items-center justify-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Secure checkout — 256-bit SSL encryption
                </p>
              </form>
            </div>
          </div>

          {/* Right: Order summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 space-y-4">
              <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-indigo-100/40 overflow-hidden">
                <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-5 text-white">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-indigo-100">
                    Order summary
                  </h3>
                </div>

                <div className="p-5 sm:p-6">
                  {/* Selected course */}
                  <div className="flex items-start gap-3 pb-4 border-b border-gray-100">
                    <div className="shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md">
                      <svg className="w-7 h-7 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                        <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-semibold text-gray-900 leading-snug">
                        Full-Stack Web Development
                      </h4>
                      <p className="text-xs text-gray-500 mt-0.5">12 weeks · Intermediate</p>
                    </div>
                    <div className="text-sm font-bold text-gray-900">$89</div>
                  </div>

                  {/* Pricing breakdown */}
                  <div className="mt-4 space-y-2.5 text-sm">
                    <div className="flex items-center justify-between text-gray-600">
                      <span>Original price</span>
                      <span className="line-through text-gray-400">$149</span>
                    </div>
                    <div className="flex items-center justify-between text-green-600 font-medium">
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                          <path d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                        </svg>
                        Discount (40%)
                      </span>
                      <span>−$60</span>
                    </div>
                    <div className="flex items-center justify-between text-gray-600">
                      <span>Tax</span>
                      <span>Calculated at checkout</span>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-base font-semibold text-gray-900">Total</span>
                    <div className="text-right">
                      <div className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                        $89
                      </div>
                      <div className="text-xs text-gray-500">USD, one-time payment</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Guarantee card */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:shadow-indigo-100 hover:border-indigo-200">
                <div className="flex items-start gap-3">
                  <div className="shrink-0 w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center transition-transform duration-300 hover:scale-110">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">7-day money-back guarantee</div>
                    <p className="mt-0.5 text-xs text-gray-500 leading-relaxed">
                      Not satisfied? Get a full refund within 7 days — no questions asked.
                    </p>
                  </div>
                </div>
              </div>

              {/* Benefits list */}
              <div className="bg-gray-50 rounded-2xl border border-gray-100 p-5">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                  What's included
                </div>
                <ul className="space-y-2.5">
                  {[
                    "Lifetime access to all course materials",
                    "Certificate of completion",
                    "Direct access to instructor",
                    "Community forum access",
                    "Project files & code samples",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                      <svg className="w-4 h-4 text-green-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}