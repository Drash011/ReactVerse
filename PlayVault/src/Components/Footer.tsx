import { ShieldCheck, FileText, CircleHelp } from "lucide-react";

const footerLinks = [
    { name: "Privacy", icon: ShieldCheck },
    { name: "Terms", icon: FileText },
    { name: "Help", icon: CircleHelp },
];

export default function Footer() {
    return (
        <footer className="relative z-10 mt-auto w-full border-t border-[#EAE7F0] bg-white/75 px-8 py-6 backdrop-blur-2xl">
            <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">

                <p className="text-xs font-medium text-[#8B8798]">
                    © {new Date().getFullYear()} PlayVault Studio. All rights reserved.
                </p>

                <div className="flex items-center gap-8">
                    {footerLinks.map(({ name, icon: Icon }) => (
                        <a
                            key={name}
                            href="#"
                            className="group flex items-center gap-2 text-xs font-semibold text-[#777286] transition-all duration-300 hover:text-[#9274C5]"
                        >
                            <Icon
                                size={16}
                                strokeWidth={1.8}
                                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110"
                            />
                            <span>{name}</span>
                        </a>
                    ))}
                </div>

            </div>
        </footer>
    );
}