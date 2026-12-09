
import { Link } from "react-router";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Explore",
      links: [
        { label: "Home", to: "/" },
        { label: "Add Food", to: "/add" },
        { label: "View Food", to: "/view" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Nutrition Guide", to: "#" },
        { label: "Food Insights", to: "#" },
        { label: "Help Center", to: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", to: "#" },
        { label: "Careers", to: "#" },
        { label: "Contact Us", to: "#" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", to: "#" },
        { label: "Terms of Service", to: "#" },
        { label: "Cookie Policy", to: "#" },
      ],
    },
  ];

  const socialLinks = [
    {
      name: "Instagram",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.8-.1-1.6-.2-2.4-.2-2.4 0-4.1 1.5-4.1 4.3v2.2H7.5V13h2.8v8h3.2z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M5.2 3.5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM3.6 8.5h3.2V20H3.6zM9 8.5h3v1.6h.1c.4-.8 1.5-1.9 3.2-1.9 3.4 0 4 2.2 4 5.1V20h-3.2v-5.9c0-1.4 0-3.1-1.9-3.1s-2.1 1.5-2.1 3V20H9z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="relative mt-20 w-full overflow-hidden border-t border-[#DCE6F0] bg-[#F3F6FB]">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#DCE9F6]/70 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-[#C9D9EA]/50 blur-[100px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-8 pt-16 sm:px-8 lg:px-12 lg:pt-20">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 gap-12 border-b border-[#DCE5EF] pb-14 sm:grid-cols-2 lg:grid-cols-6 lg:gap-10">

          {/* Brand Section */}
          <div className="flex flex-col gap-6 sm:col-span-2 lg:col-span-2">

            <Link to="/" className="group flex w-fit items-center gap-3.5">

              <div className="relative">
                <div className="absolute -inset-1 rounded-2xl bg-[#527BA7]/30 opacity-0 blur-md transition-all duration-500 group-hover:opacity-100" />

                <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-[17px] bg-linear-to-br from-[#172B4D] via-[#24466D] to-[#527BA7] text-white shadow-lg shadow-[#24466D]/25 transition-all duration-500 group-hover:-translate-y-1 group-hover:rotate-[-5deg] group-hover:shadow-xl">
                  <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                  <svg viewBox="0 0 24 24" fill="currentColor" className="relative z-10 h-6 w-6 transition-transform duration-500 group-hover:scale-110">
                    <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 5z" />
                  </svg>
                </div>
              </div>

              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-[-1.2px] text-[#172B4D] transition-colors duration-300 group-hover:text-[#527BA7]">
                  Meal<span className="text-[#527BA7]">Metric</span>
                </span>
                <span className="mt-1 text-[9px] font-bold uppercase tracking-[3px] text-slate-400">
                  Smart Food Management
                </span>
              </div>
            </Link>

            <p className="max-w-sm text-[14px] leading-7 text-slate-500">
              Discover, organize, and manage your food collection with a smarter experience. Make every meal count.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  aria-label={social.name}
                  title={social.name}
                  className="group flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE6F0] bg-white/80 text-[#52708F] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#527BA7] hover:bg-[#24466D] hover:text-white hover:shadow-lg hover:shadow-[#24466D]/20 active:scale-95"
                >
                  <span className="transition-transform duration-300 group-hover:scale-110">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Footer Link Sections */}
          {footerSections.map((section) => (
            <div key={section.title} className="flex flex-col gap-6">
              <div>
                <h3 className="text-[12px] font-extrabold uppercase tracking-[2px] text-[#24466D]">
                  {section.title}
                </h3>
                <div className="mt-3 h-[3px] w-8 rounded-full bg-linear-to-r from-[#24466D] to-[#8AA8C7] transition-all duration-500 hover:w-14" />
              </div>

              <ul className="flex flex-col gap-4">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="group inline-flex w-fit items-center gap-2 text-[13px] font-medium text-slate-500 transition-all duration-300 hover:translate-x-1 hover:text-[#24466D]"
                    >
                      <span className="relative">
                        {link.label}
                        <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 rounded-full bg-[#527BA7] transition-all duration-300 group-hover:w-full" />
                      </span>

                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="h-3 w-3 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Information Bar */}
        <div className="flex flex-col items-center justify-between gap-6 pt-8 sm:flex-row">

          <p className="text-center text-xs font-medium tracking-wide text-slate-400 sm:text-left">
            © {currentYear} <span className="font-bold text-[#24466D]">MealMetric</span>. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-slate-400">
            <span className="transition-colors duration-300 hover:text-[#24466D]">
              Made for food lovers
            </span>

            <span className="hidden h-1 w-1 rounded-full bg-[#9DB1C7] sm:block" />

            <span className="flex items-center gap-1.5">
              Crafted with
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4 text-[#527BA7] transition-transform duration-300 hover:scale-125"
              >
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
              and care.
            </span>
          </div>

          <Link
            to="/"
            className="group flex items-center gap-2 rounded-full border border-[#DCE6F0] bg-white/80 px-4 py-2 text-xs font-bold text-[#24466D] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#9DB8D2] hover:bg-white hover:shadow-md"
          >
            Back to top
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-1"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m5 15 7-7 7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </footer>
  );
}
