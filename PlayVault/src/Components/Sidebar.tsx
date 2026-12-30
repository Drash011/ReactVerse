
import { Link, NavLink } from "react-router";
import {
  Gamepad2,
  House,
  Plus,
  Layers3,
  Crown,
  ArrowUpRight,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
}

export default function Sidebar({ isOpen }: SidebarProps) {

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    [
      "group relative isolate flex items-center overflow-hidden rounded-xl border py-3.5 text-sm font-semibold",
      "backdrop-blur-xl transition-all duration-500 ease-out",
      isOpen
        ? "justify-start gap-4 px-4"
        : "justify-center px-3",
      isActive
        ? "border-white/30 bg-white/20 text-white shadow-[0_8px_25px_rgba(190,165,240,0.20)]"
        : "border-transparent bg-transparent text-[#D5CDE7] hover:border-white/20 hover:bg-white/10 hover:text-white hover:shadow-[0_8px_25px_rgba(190,165,240,0.15)]",
    ].join(" ");

  return (
    <aside
      className={`fixed left-0 top-0 z-50 flex h-screen flex-col overflow-hidden border-r border-white/15 bg-gradient-to-b from-[#302747] via-[#302744] to-[#29223F] py-5 shadow-[8px_0_40px_rgba(35,25,55,0.18)] transition-all duration-500 ease-in-out lg:py-7 ${
        isOpen
          ? "w-[258px] px-5"
          : "w-[76px] px-2 sm:w-[88px] sm:px-3"
      }`}
    >

      {/* Ambient Background */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#A98BDA]/20 blur-[90px]" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-[#9274C5]/25 blur-[100px]" />

      {/* Logo */}
      <Link
        to="/home"
        title="PlayVault"
        className={`group relative mb-10 flex shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-2.5 backdrop-blur-xl transition-all duration-500 hover:border-white/25 hover:bg-white/12 hover:shadow-[0_8px_30px_rgba(190,165,240,0.15)] lg:mb-12 lg:p-3 ${
          isOpen ? "justify-start" : "justify-center"
        }`}
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-gradient-to-br from-[#C6B0EF] to-[#8066B6] shadow-lg shadow-black/20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 lg:h-11 lg:w-11">
          <Gamepad2 size={25} className="text-white" />
        </div>

        <div
          className={`overflow-hidden whitespace-nowrap transition-all duration-300 ${
            isOpen ? "w-auto opacity-100" : "hidden w-0 opacity-0"
          }`}
        >
          <h2 className="text-[21px] font-extrabold tracking-tight text-white">
            Play<span className="text-[#C5A7F0]">Vault</span>
          </h2>

          <p className="mt-0.5 text-[9px] font-semibold tracking-[2px] text-[#C7BCD9]">
            GAME COLLECTION
          </p>
        </div>
      </Link>

      {/* Navigation Heading */}
      <div
        className={`relative mb-5 overflow-hidden px-3 transition-all duration-300 ${
          isOpen ? "h-auto opacity-100" : "hidden h-0 opacity-0"
        }`}
      >
        <p className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[2px] text-[#A69BBE]">
          Workspace
        </p>
      </div>

      {/* Navigation */}
      <nav className="relative flex flex-col gap-3">

        {/* Home */}
        <NavLink
          to="/home"
          end
          className={linkClass}
          title="Home"
        >
          <span className="pointer-events-none absolute inset-0 -translate-x-[120%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[120%]" />

          <House
            size={21}
            strokeWidth={2}
            className="relative z-10 shrink-0 transition-all duration-300 group-hover:scale-110"
          />

          <span
            className={`relative z-10 whitespace-nowrap transition-all duration-300 ${
              isOpen ? "block opacity-100" : "hidden opacity-0"
            }`}
          >
            Home
          </span>
        </NavLink>

        {/* Add Page */}
        <NavLink
          to="/add-page"
          className={linkClass}
          title="Add Page"
        >
          <span className="pointer-events-none absolute inset-0 -translate-x-[120%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[120%]" />

          <Plus
            size={22}
            strokeWidth={2.2}
            className="relative z-10 shrink-0 transition-all duration-300 group-hover:rotate-90 group-hover:scale-110"
          />

          <span
            className={`relative z-10 whitespace-nowrap transition-all duration-300 ${
              isOpen ? "block opacity-100" : "hidden opacity-0"
            }`}
          >
            Add Page
          </span>
        </NavLink>

        {/* View Page */}
        <NavLink
          to="/view-page"
          className={linkClass}
          title="View Page"
        >
          <span className="pointer-events-none absolute inset-0 -translate-x-[120%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[120%]" />

          <Layers3
            size={21}
            strokeWidth={2}
            className="relative z-10 shrink-0 transition-all duration-300 group-hover:scale-110"
          />

          <span
            className={`relative z-10 whitespace-nowrap transition-all duration-300 ${
              isOpen ? "block opacity-100" : "hidden opacity-0"
            }`}
          >
            View Page
          </span>
        </NavLink>

      </nav>

      {/* Bottom Section */}
      <div className="relative mt-auto">

        <div className="mb-5 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

        {/* Collapsed Upgrade Icon */}
        <div
          className={`justify-center ${
            isOpen ? "hidden" : "flex"
          }`}
        >
          <div
            title="Upgrade to Pro"
            className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[#EBD4A9] shadow-lg transition-all duration-300 hover:scale-110 hover:bg-white/20 hover:shadow-[0_5px_20px_rgba(248,230,201,0.20)]"
          >
            <Crown
              size={21}
              className="transition-transform duration-300 group-hover:rotate-12"
            />
          </div>
        </div>

        {/* Expanded Upgrade Card */}
        <div
          className={`group relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.08] p-4 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.14] hover:shadow-[0_12px_35px_rgba(180,150,230,0.18)] ${
            isOpen ? "block" : "hidden"
          }`}
        >

          {/* Glass Reflection */}
          <div className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

          <div className="relative z-10 mb-4 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-white/20 to-white/[0.04] shadow-inner backdrop-blur-xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
              <Gamepad2
                size={38}
                strokeWidth={1.5}
                className="text-[#D2BCFF] drop-shadow-[0_4px_12px_rgba(170,135,225,0.45)]"
              />
            </div>
          </div>

          <div className="relative z-10">
            <h3 className="text-sm font-bold text-white">
              Upgrade to Pro
            </h3>

            <p className="mt-1.5 text-xs leading-5 text-[#D0C6E0]">
              Unlock advanced collection features.
            </p>

            <button
              type="button"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-gradient-to-r from-[#F3D9AC]/95 to-[#F8E6C9]/95 px-3 py-2.5 text-xs font-bold text-[#352A45] shadow-lg shadow-black/10 backdrop-blur-xl transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_5px_20px_rgba(248,230,201,0.25)] active:scale-95"
            >
              <Crown size={15} />
              Upgrade Now
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>
          </div>
        </div>

        {/* Copyright */}
        <p
          className={`mt-6 overflow-hidden whitespace-nowrap text-center text-[10px] font-medium tracking-wide text-[#AFA3C3] transition-all duration-300 ${
            isOpen ? "block opacity-100" : "hidden opacity-0"
          }`}
        >
          © 2026 PlayVault Studio
        </p>

      </div>
    </aside>
  );
}
