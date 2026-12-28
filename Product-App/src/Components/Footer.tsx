import { Link, NavLink } from "react-router";
import { Layers3, ArrowUpRight, Heart, Sparkles, Package } from "lucide-react";

export default function Footer() {
  const navItems = [
    { name: "Home", path: "/home" },
    { name: "Add Product", path: "/add-product" },
    { name: "View Product", path: "/view-product" },
  ];

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-[#e5e9df] bg-[#fafbf7]">
      {/* Background Effects */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#dce8d7]/60 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-[#e7eee2]/70 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 pb-7 pt-16 sm:px-8 lg:px-10">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 border-b border-[#e8ece4] pb-14 md:grid-cols-[1.4fr_0.7fr_1fr] md:gap-16">
          {/* Brand Section */}
          <div className="space-y-6">
            <Link to="/home" className="group inline-flex items-center gap-3">
              <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-linear-to-br from-[#63866b] via-[#456d50] to-[#294b35] text-white shadow-lg shadow-[#365d45]/20 transition-all duration-500 group-hover:-translate-y-1 group-hover:rotate-6 group-hover:shadow-xl group-hover:shadow-[#365d45]/30">
                <div className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                <Layers3 size={24} strokeWidth={2.2} />
              </div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-[#263a2d] transition-colors duration-300 group-hover:text-[#63866b]">
                  Product<span className="text-[#63866b]">Hub</span>
                </h2>

                <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[3px] text-[#929d8e]">
                  Management Studio
                </p>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-7 text-[#7b877a]">
              Simplify your product management experience. Organize your
              collection, manage products and keep everything in one place.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#dce7d7] bg-[#edf3e9]/80 px-4 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c6d7c0] hover:bg-[#e8f0e4] hover:shadow-md hover:shadow-[#365d45]/10">
              <Sparkles size={14} className="text-[#52765c]" />

              <span className="text-xs font-semibold tracking-wide text-[#456d50]">
                Manage products smarter.
              </span>
            </div>
          </div>

          {/* Navigation Section */}
          <div className="md:mx-auto">
            <h3 className="mb-7 text-xs font-bold uppercase tracking-[2.5px] text-[#304534]">
              Quick Links
            </h3>

            <nav className="flex flex-col items-start gap-5">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `group relative w-fit text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "font-semibold text-[#52765c]"
                        : "text-[#7b877a] hover:translate-x-1 hover:text-[#365d45]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.name}

                      <span
                        className={`absolute -bottom-1 left-0 h-0.5 rounded-full bg-[#63866b] transition-all duration-300 ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Get Started Section */}
          <div className="md:ml-auto md:w-full md:max-w-xs">
            <h3 className="mb-7 text-xs font-bold uppercase tracking-[2.5px] text-[#304534]">
              Get Started
            </h3>

            <div className="group relative overflow-hidden rounded-2xl border border-[#dce7d7] bg-linear-to-br from-[#edf3e9] via-[#fafbf7] to-[#e6eee2] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#c5d7bf] hover:shadow-xl hover:shadow-[#365d45]/10">
              {/* Card Decoration */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#c9dcc3]/50 blur-3xl transition-transform duration-700 group-hover:scale-150" />

              <div className="pointer-events-none absolute -bottom-12 -left-12 h-28 w-28 rounded-full bg-[#dce8d7]/70 blur-3xl" />

              <div className="relative">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-[#63866b] to-[#365d45] text-white shadow-lg shadow-[#365d45]/20 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <Package size={21} />
                </div>

                <h4 className="mb-2 text-lg font-bold tracking-tight text-[#263a2d]">
                  Everything in one place.
                </h4>

                <p className="mb-6 text-xs leading-6 text-[#7b877a]">
                  Keep your products organized and manage your collection
                  effortlessly.
                </p>

                <Link
                  to="/view-product"
                  className="group/btn inline-flex items-center gap-3 rounded-xl bg-[#294b35] px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-[#365d45]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#52765c] hover:shadow-[#365d45]/20 active:scale-95"
                >
                  Explore Products
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 pt-7 sm:flex-row">
          <p className="text-center text-xs font-medium text-[#929d8e]">
            © {new Date().getFullYear()}{" "}
            <span className="font-bold text-[#456d50]">ProductHub.</span> All
            rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs font-medium text-[#7b877a]">
            Crafted with
            <Heart
              size={14}
              className="fill-[#bd7777] text-[#bd7777] transition-transform duration-300 hover:scale-125"
            />
            for better management.
          </p>
        </div>
      </div>
    </footer>
  );
}
