import { Link } from "react-router";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-900/40 transition-all duration-300 group-hover:shadow-xl group-hover:shadow-indigo-500/50 group-hover:scale-110 group-hover:rotate-6">
                <svg
                  className="w-6 h-6 text-white transition-transform duration-300 group-hover:scale-110"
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
              <span className="relative text-xl font-bold text-white tracking-tight">
                Acad<span className="text-indigo-400 transition-colors duration-300 group-hover:text-purple-400">emia</span>
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full transition-all duration-300 group-hover:w-full" />
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-gray-400 max-w-xs transition-colors duration-300 hover:text-gray-300">
              Empowering learners worldwide with quality education, expert
              instructors, and a community that helps you grow beyond limits.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-800 text-gray-400 transition-all duration-300 hover:bg-gradient-to-br hover:from-indigo-600 hover:to-purple-600 hover:text-white hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-900/50 hover:scale-110 active:scale-95"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-800 text-gray-400 transition-all duration-300 hover:bg-gradient-to-br hover:from-indigo-600 hover:to-purple-600 hover:text-white hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-900/50 hover:scale-110 active:scale-95"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-800 text-gray-400 transition-all duration-300 hover:bg-gradient-to-br hover:from-indigo-600 hover:to-purple-600 hover:text-white hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-900/50 hover:scale-110 active:scale-95"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-800 text-gray-400 transition-all duration-300 hover:bg-gradient-to-br hover:from-indigo-600 hover:to-purple-600 hover:text-white hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-900/50 hover:scale-110 active:scale-95"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Learn
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link to="/courses" className="relative text-sm text-gray-400 inline-block transition-all duration-300 hover:text-indigo-400 hover:translate-x-1 group">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-0.5 bg-indigo-400 rounded-full transition-all duration-300 group-hover:w-2 -ml-3" />
                  All Courses
                </Link>
              </li>
              <li>
                <Link to="/categories" className="relative text-sm text-gray-400 inline-block transition-all duration-300 hover:text-indigo-400 hover:translate-x-1 group">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-0.5 bg-indigo-400 rounded-full transition-all duration-300 group-hover:w-2 -ml-3" />
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/instructors" className="relative text-sm text-gray-400 inline-block transition-all duration-300 hover:text-indigo-400 hover:translate-x-1 group">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-0.5 bg-indigo-400 rounded-full transition-all duration-300 group-hover:w-2 -ml-3" />
                  Instructors
                </Link>
              </li>
              <li>
                <Link to="/certifications" className="relative text-sm text-gray-400 inline-block transition-all duration-300 hover:text-indigo-400 hover:translate-x-1 group">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-0.5 bg-indigo-400 rounded-full transition-all duration-300 group-hover:w-2 -ml-3" />
                  Certifications
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link to="/about" className="relative text-sm text-gray-400 inline-block transition-all duration-300 hover:text-indigo-400 hover:translate-x-1 group">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-0.5 bg-indigo-400 rounded-full transition-all duration-300 group-hover:w-2 -ml-3" />
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/careers" className="relative text-sm text-gray-400 inline-block transition-all duration-300 hover:text-indigo-400 hover:translate-x-1 group">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-0.5 bg-indigo-400 rounded-full transition-all duration-300 group-hover:w-2 -ml-3" />
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/blog" className="relative text-sm text-gray-400 inline-block transition-all duration-300 hover:text-indigo-400 hover:translate-x-1 group">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-0.5 bg-indigo-400 rounded-full transition-all duration-300 group-hover:w-2 -ml-3" />
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="relative text-sm text-gray-400 inline-block transition-all duration-300 hover:text-indigo-400 hover:translate-x-1 group">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-0.5 bg-indigo-400 rounded-full transition-all duration-300 group-hover:w-2 -ml-3" />
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Support
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link to="/help" className="relative text-sm text-gray-400 inline-block transition-all duration-300 hover:text-indigo-400 hover:translate-x-1 group">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-0.5 bg-indigo-400 rounded-full transition-all duration-300 group-hover:w-2 -ml-3" />
                  Help Center
                </Link>
              </li>
              <li>
                <Link to="/faq" className="relative text-sm text-gray-400 inline-block transition-all duration-300 hover:text-indigo-400 hover:translate-x-1 group">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-0.5 bg-indigo-400 rounded-full transition-all duration-300 group-hover:w-2 -ml-3" />
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="relative text-sm text-gray-400 inline-block transition-all duration-300 hover:text-indigo-400 hover:translate-x-1 group">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-0.5 bg-indigo-400 rounded-full transition-all duration-300 group-hover:w-2 -ml-3" />
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="relative text-sm text-gray-400 inline-block transition-all duration-300 hover:text-indigo-400 hover:translate-x-1 group">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-0.5 bg-indigo-400 rounded-full transition-all duration-300 group-hover:w-2 -ml-3" />
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Stay Updated
            </h3>
            <p className="mt-4 text-sm text-gray-400">
              Get the latest courses and learning tips straight to your inbox.
            </p>
            <form className="mt-4 flex flex-col gap-2 group/form">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-3.5 py-2.5 text-sm bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent hover:border-indigo-500/50 hover:bg-gray-800/80"
                />
                <span className="absolute inset-0 rounded-lg pointer-events-none ring-1 ring-indigo-500/0 transition-all duration-300 group-focus-within/form:ring-indigo-500/50" />
              </div>
              <button
                type="submit"
                className="relative w-full px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg shadow-md shadow-indigo-900/40 transition-all duration-300 hover:from-indigo-500 hover:to-purple-500 hover:shadow-xl hover:shadow-indigo-700/60 hover:-translate-y-0.5 active:scale-95 active:translate-y-0 overflow-hidden group/btn"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
                <span className="relative z-10 flex items-center justify-center gap-1.5">
                  Subscribe
                  <svg
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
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
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500 text-center md:text-left">
              © {currentYear}{" "}
              <span className="text-gray-300 font-medium transition-colors duration-300 hover:text-indigo-400 cursor-default">Academia</span>. All
              rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                to="/privacy"
                className="relative text-xs text-gray-500 transition-colors duration-300 hover:text-indigo-400 group"
              >
                Privacy
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-indigo-400 transition-all duration-300 group-hover:w-full" />
              </Link>
              <Link
                to="/terms"
                className="relative text-xs text-gray-500 transition-colors duration-300 hover:text-indigo-400 group"
              >
                Terms
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-indigo-400 transition-all duration-300 group-hover:w-full" />
              </Link>
              <Link
                to="/cookies"
                className="relative text-xs text-gray-500 transition-colors duration-300 hover:text-indigo-400 group"
              >
                Cookies
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-indigo-400 transition-all duration-300 group-hover:w-full" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}