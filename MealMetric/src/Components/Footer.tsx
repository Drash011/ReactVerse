import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        
        {/* 5-Column Grid Layout */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 lg:grid-cols-6">
          
          {/* Column 1: Brand & Description (Spans 2 columns on large screens for balance) */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 group w-fit">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-orange-500 to-amber-400 text-white shadow-md shadow-orange-500/20 transition-transform duration-300 group-hover:scale-105">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900 group-hover:text-orange-600 transition-colors">
                Meal<span className="text-orange-500">Metric</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-500 max-w-xs">
              Discover, track, and manage your daily meals with a premium, intuitive experience. Eat smarter, live better.
            </p>
          </div>

          {/* Column 2: App Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold tracking-wider text-gray-900 uppercase">App</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link to="/" className="text-sm text-gray-500 hover:text-orange-600 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/add" className="text-sm text-gray-500 hover:text-orange-600 transition-colors">Add Food</Link>
              </li>
              <li>
                <Link to="/view" className="text-sm text-gray-500 hover:text-orange-600 transition-colors">View Food</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold tracking-wider text-gray-900 uppercase">Resources</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a href="#" className="text-sm text-gray-500 hover:text-orange-600 transition-colors">Nutrition Guide</a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-500 hover:text-orange-600 transition-colors">Blog</a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-500 hover:text-orange-600 transition-colors">Help Center</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Company (New) */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold tracking-wider text-gray-900 uppercase">Company</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a href="#" className="text-sm text-gray-500 hover:text-orange-600 transition-colors">About Us</a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-500 hover:text-orange-600 transition-colors">Careers</a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-500 hover:text-orange-600 transition-colors">Press</a>
              </li>
            </ul>
          </div>

          {/* Column 5: Legal */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold tracking-wider text-gray-900 uppercase">Legal</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a href="#" className="text-sm text-gray-500 hover:text-orange-600 transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-500 hover:text-orange-600 transition-colors">Terms of Service</a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-500 hover:text-orange-600 transition-colors">Contact Us</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between border-t border-gray-100 pt-8 sm:flex-row">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} MealMetric. All rights reserved.
          </p>
          <div className="mt-4 flex items-center space-x-2 text-sm text-gray-400 sm:mt-0">
            <span>Made with</span>
            <svg className="h-4 w-4 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
            <span>for food lovers.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}