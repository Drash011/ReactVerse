import { NavLink } from "react-router";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-xl transition-all duration-300">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Premium Logo */}
        <div className="flex cursor-pointer items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-tr from-orange-500 to-amber-400 text-white shadow-lg shadow-orange-500/30 transition-transform duration-300 group-hover:scale-105 group-hover:shadow-orange-500/50">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
              <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
            </svg>
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-gray-900 transition-colors duration-300 group-hover:text-orange-600">
            Meal<span className="text-orange-500 transition-colors duration-300 group-hover:text-amber-500">Metric</span>
          </span>
        </div>

        {/* Navigation Links with Premium Hover Effects */}
        <nav className="hidden md:flex items-center gap-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `relative rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ease-out overflow-hidden group ${
                isActive
                  ? "text-orange-600 bg-orange-50"
                  : "text-gray-600 hover:text-orange-600 hover:bg-orange-50/50"
              }`
            }
          >
            Home
          </NavLink>
          
          <NavLink
            to="/add"
            className={({ isActive }) =>
              `relative rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ease-out overflow-hidden group ${
                isActive
                  ? "text-orange-600 bg-orange-50"
                  : "text-gray-600 hover:text-orange-600 hover:bg-orange-50/50"
              }`
            }
          >
            Add Food
          </NavLink>
          
          <NavLink
            to="/view"
            className={({ isActive }) =>
              `relative rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ease-out overflow-hidden group ${
                isActive
                  ? "text-orange-600 bg-orange-50"
                  : "text-gray-600 hover:text-orange-600 hover:bg-orange-50/50"
              }`
            }
          >
            View Food
          </NavLink>
        </nav>

        {/* Premium CTA Button */}
        <div className="flex items-center gap-4">
          <button className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-gray-900 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-gray-900/20 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2">
            <span className="absolute inset-0 bg-linear-to-r from-orange-500 to-amber-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></span>
            <span className="relative flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-4 w-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              Add Recipe
            </span>
          </button>
        </div>

      </div>
    </header>
  );
}