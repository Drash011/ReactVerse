import { Link } from "react-router";

export default function LoginPage() {
  return (
    <>
      <section className="relative min-h-[calc(100vh-5rem)] flex items-center overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-12">
        <div className="absolute top-0 -left-20 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-purple-200/40 rounded-full blur-3xl" />

        <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Brand / Social proof panel */}
            <div className="hidden lg:block">
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 p-10 text-white shadow-2xl shadow-indigo-300/40">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />

                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center mb-6">
                    <svg
                      className="w-7 h-7"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>

                  <h2 className="text-3xl font-bold leading-tight">
                    Welcome back to
                    <span className="block text-indigo-200">Academia</span>
                  </h2>
                  <p className="mt-4 text-sm text-indigo-100 leading-relaxed">
                    Pick up right where you left off. Your courses, progress,
                    and community are waiting for you.
                  </p>

                  <div className="mt-8 space-y-4">
                    {[
                      { value: "250+", label: "Courses to explore" },
                      { value: "15K+", label: "Learners worldwide" },
                      { value: "4.9★", label: "Average rating" },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="flex items-center gap-3 rounded-xl bg-white/10 backdrop-blur-sm p-3 transition-colors duration-300 hover:bg-white/15"
                      >
                        <div className="text-lg font-bold">{stat.value}</div>
                        <div className="text-xs text-indigo-100">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Mini testimonial */}
                  <div className="mt-8 rounded-2xl bg-white/10 backdrop-blur-sm p-4">
                    <p className="text-xs text-indigo-50 leading-relaxed italic">
                      "I landed my first developer role 6 months after starting
                      here. Best decision I ever made."
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-[10px] font-bold">
                        SJ
                      </div>
                      <div className="text-[11px] text-indigo-100">
                        Sarah J. · Frontend Developer
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Login card */}
            <div className="w-full max-w-md mx-auto">
              <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-indigo-100/50 p-6 sm:p-8">
                <div className="text-center mb-7">
                  <h1 className="text-2xl font-bold text-gray-900">Sign in</h1>
                  <p className="mt-1.5 text-sm text-gray-600">
                    Don't have an account?{" "}
                    <Link
                      to="/signup"
                      className="font-semibold text-indigo-600 transition-colors duration-300 hover:text-indigo-700 hover:underline underline-offset-2"
                    >
                      Create one
                    </Link>
                  </p>
                </div>

                {/* Social buttons */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[
                    {
                      name: "Google",
                      path: "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z",
                    },
                    {
                      name: "GitHub",
                      path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
                    },
                  ].map((social) => (
                    <button
                      key={social.name}
                      type="button"
                      className="group inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl shadow-sm transition-all duration-300 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 hover:-translate-y-0.5 hover:shadow-md active:scale-95"
                    >
                      <svg
                        className="w-4 h-4 transition-transform duration-300 group-hover:scale-110"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d={social.path} />
                      </svg>
                      {social.name}
                    </button>
                  ))}
                </div>

                {/* Divider */}
                <div className="relative my-5">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200" />
                  </div>
                  <div className="relative flex justify-center">
                    <span className="bg-white px-3 text-xs text-gray-500 uppercase tracking-wider">
                      or continue with email
                    </span>
                  </div>
                </div>

                {/* Form */}
                <form className="space-y-4">
                  <div>
                    <label
                      htmlFor="login-email"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Email address
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300 focus:bg-white"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="login-password"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Password
                      </label>
                      <Link
                        to="/forgot-password"
                        className="text-xs font-semibold text-indigo-600 transition-colors duration-300 hover:text-indigo-700 hover:underline underline-offset-2"
                      >
                        Forgot?
                      </Link>
                    </div>
                    <input
                      id="login-password"
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-3 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300 focus:bg-white"
                    />
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500/30 transition-colors duration-200 cursor-pointer"
                    />
                    <span className="text-sm text-gray-600 transition-colors duration-300 group-hover:text-gray-900">
                      Remember me for 30 days
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="group relative w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg shadow-indigo-300/50 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-400/60 hover:-translate-y-0.5 active:scale-95 overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="relative z-10 flex items-center gap-2">
                      Sign in
                      <svg
                        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={2.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </span>
                  </button>
                </form>

                <p className="mt-6 text-center text-xs text-gray-500">
                  By signing in, you agree to our{" "}
                  <Link
                    to="/terms"
                    className="text-indigo-600 hover:underline underline-offset-2 transition-colors duration-300"
                  >
                    Terms
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/privacy"
                    className="text-indigo-600 hover:underline underline-offset-2 transition-colors duration-300"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
