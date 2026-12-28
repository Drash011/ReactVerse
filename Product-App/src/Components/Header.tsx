import { Link, NavLink } from "react-router";
import {
  LayoutDashboard,
  PlusCircle,
  Package,
  Layers3,
} from "lucide-react";

interface NavItem {
  name: string;
  path: string;
  icon: React.ElementType;
}

export default function Header() {
  const navItems: NavItem[] = [
    { name: "Home", path: "/home", icon: LayoutDashboard },
    { name: "Add Product", path: "/add-product", icon: PlusCircle },
    { name: "View Product", path: "/view-product", icon: Package },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e5e9df] bg-[#fafbf7]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

        {/* Brand */}
        <Link to="/home" className="group flex items-center gap-3">
          <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-linear-to-br from-[#63866b] via-[#456d50] to-[#294b35] text-white shadow-lg shadow-[#365d45]/20 transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:rotate-8 group-hover:scale-105 group-hover:shadow-xl group-hover:shadow-[#365d45]/30">
            <div className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <Layers3
              size={23}
              strokeWidth={2.2}
              className="relative transition-transform duration-500 group-hover:rotate-6"
            />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-[#263a2d] transition-colors duration-300 group-hover:text-[#52765c]">
              Product<span className="text-[#63866b]">Hub</span>
            </h1>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[2px] text-[#929d8e] transition-colors duration-300 group-hover:text-[#63866b]">
              Management Studio
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `group relative flex items-center gap-2.5 overflow-hidden rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 ease-out ${
                    isActive
                      ? "bg-[#eaf0e6] text-[#365d45] shadow-sm shadow-[#365d45]/10"
                      : "text-[#788477] hover:-translate-y-0.5 hover:bg-[#edf2e9] hover:text-[#365d45] hover:shadow-md hover:shadow-[#365d45]/5"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {/* Soft hover highlight */}
                    <span className="absolute inset-0 rounded-xl bg-linear-to-r from-[#e3ecdf]/0 via-[#e3ecdf]/70 to-[#e3ecdf]/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    {/* Icon */}
                    <Icon
                      size={18}
                      strokeWidth={isActive ? 2.5 : 2}
                      className="relative z-10 transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-110"
                    />

                    {/* Label */}
                    <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5">
                      {item.name}
                    </span>

                    {/* Animated underline */}
                    <span
                      className={`absolute bottom-0 left-5 right-5 h-[2.5px] origin-left rounded-full bg-linear-to-r from-[#63866b] to-[#294b35] transition-transform duration-300 ease-out ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Mobile Navigation */}
        <nav className="flex items-center gap-1.5 md:hidden">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                aria-label={item.name}
                title={item.name}
                className={({ isActive }) =>
                  `group flex items-center justify-center rounded-xl p-3 transition-all duration-300 active:scale-90 ${
                    isActive
                      ? "bg-[#365d45] text-white shadow-md shadow-[#365d45]/20"
                      : "bg-[#f0f3ec] text-[#718174] hover:-translate-y-0.5 hover:bg-[#e3ecdf] hover:text-[#365d45] hover:shadow-md hover:shadow-[#365d45]/10"
                  }`
                }
              >
                <Icon
                  size={18}
                  className="transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                />
              </NavLink>
            );
          })}
        </nav>

      </div>
    </header>
  );
}
