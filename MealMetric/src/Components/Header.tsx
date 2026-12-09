
import { useState } from "react";
import { NavLink } from "react-router";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Overview", path: "/" },
    { name: "Add Food", path: "/add" },
    { name: "Food Library", path: "/view" },
  ];

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `relative flex items-center gap-2 rounded-xl px-5 py-3 text-[13px] font-semibold tracking-wide transition-all duration-300 ${
      isActive
        ? "bg-white text-[#24466D] shadow-[0_4px_15px_rgba(23,43,77,0.09)]"
        : "text-slate-500 hover:bg-white/70 hover:text-[#24466D]"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6">
      <div className="relative mx-auto max-w-[1440px]">

        {/* Ambient background glow */}
        <div className="pointer-events-none absolute -inset-x-4 -inset-y-2 -z-10 rounded-[30px] bg-[#DCE9F6]/50 blur-2xl" />

        <div className="relative rounded-[22px] border border-white/80 bg-white/85 shadow-[0_10px_40px_rgba(23,43,77,0.09)] backdrop-blur-2xl">

          {/* Main Header */}
          <div className="flex h-[78px] items-center justify-between px-4 sm:px-6 lg:px-8">

            {/* Brand */}
            <NavLink
              to="/"
              className="group flex shrink-0 items-center gap-3.5"
              aria-label="MealMetric home"
            >
              <div className="relative">
                <div className="absolute -inset-1 rounded-2xl bg-[#6D91B8]/30 opacity-0 blur-md transition-all duration-500 group-hover:opacity-100" />

                <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-[17px] bg-linear-to-br from-[#172B4D] via-[#24466D] to-[#527BA7] text-white shadow-[0_6px_16px_rgba(36,70,109,0.3)] transition-all duration-500 group-hover:-translate-y-1 group-hover:rotate-[-5deg] group-hover:shadow-[0_12px_25px_rgba(36,70,109,0.35)]">

                  <div className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="relative z-10 h-[25px] w-[25px] transition-transform duration-500 group-hover:scale-110"
                  >
                    <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
                  </svg>
                </div>

                <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-[#91A9C5] shadow-sm" />
              </div>

              <div className="flex flex-col">
                <span className="text-[23px] font-black leading-none tracking-[-1.2px] text-[#172B4D] transition-colors duration-300 group-hover:text-[#4776A8]">
                  Meal<span className="text-[#527BA7]">Metric</span>
                </span>
                <span className="mt-1.5 text-[9px] font-bold uppercase tracking-[3px] text-slate-400">
                  Smart Food Management
                </span>
              </div>
            </NavLink>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-1.5 rounded-2xl border border-[#E5ECF4] bg-[#F1F5FA]/90 p-1.5 shadow-inner lg:flex">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={navClass}
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span className="absolute inset-0 rounded-xl bg-white shadow-[0_4px_15px_rgba(23,43,77,0.08)]" />
                      )}
                      <span className="relative z-10">{item.name}</span>
                      {isActive && (
                        <span className="relative z-10 h-1.5 w-1.5 rounded-full bg-[#527BA7] shadow-[0_0_8px_rgba(82,123,167,0.7)]" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3">

              {/* Add Recipe CTA */}
              <NavLink
                to="/add"
                className="group relative hidden items-center gap-2.5 overflow-hidden rounded-[15px] bg-linear-to-br from-[#172B4D] via-[#24466D] to-[#3F6B98] px-5 py-3 text-[13px] font-bold text-white shadow-[0_7px_18px_rgba(36,70,109,0.23)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_25px_rgba(36,70,109,0.32)] active:translate-y-0 active:scale-[0.97] sm:inline-flex"
              >
                <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                <span className="relative flex h-6 w-6 items-center justify-center rounded-lg bg-white/15 transition-all duration-300 group-hover:rotate-90 group-hover:bg-white/25">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    className="h-4 w-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 5v14m7-7H5"
                    />
                  </svg>
                </span>

                <span className="relative">Add Recipe</span>

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="relative h-3.5 w-3.5 opacity-60 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 12h14m-6-6 6 6-6 6"
                  />
                </svg>
              </NavLink>

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2EAF3] bg-[#F3F6FB] text-[#24466D] transition-all duration-300 hover:border-[#A9BED5] hover:bg-[#E2ECF6] active:scale-95 lg:hidden"
              >
                {mobileMenuOpen ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                    <path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                    <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`grid transition-all duration-300 ease-in-out lg:hidden ${
              mobileMenuOpen
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div className="space-y-2 border-t border-[#E8EEF5] px-4 py-4">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-300 ${
                        isActive
                          ? "bg-[#E2ECF6] text-[#24466D] shadow-sm"
                          : "text-slate-600 hover:bg-[#F1F5FA] hover:text-[#24466D]"
                      }`
                    }
                  >
                    {item.name}
                    <span className="text-lg opacity-50">→</span>
                  </NavLink>
                ))}

                <NavLink
                  to="/add"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#172B4D] to-[#3F6B98] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#24466D]/20 transition-all duration-300 active:scale-[0.98]"
                >
                  <span>+</span>
                  Add Recipe
                </NavLink>
              </div>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
