
import { useState } from "react";
import {
    Menu,
    Search,
    Bell,
    ChevronDown,
    UserRound,
    Settings,
    LogOut
} from "lucide-react";

type TopbarProps = {
    onMenuClick?: () => void;
};

export default function Topbar({ onMenuClick }: TopbarProps) {
    const [profileOpen, setProfileOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 w-full border-b border-[#E9E7F1]/80 bg-white/75 px-8 py-2 shadow-[0_4px_25px_rgba(52,52,71,0.04)] backdrop-blur-2xl">

            <div className="flex items-center justify-between gap-6">

                {/* Left Section */}
                <div className="flex shrink-0 items-center gap-4">

                    <button
                        type="button"
                        onClick={onMenuClick}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-[#55536C] transition-all duration-300 hover:border-[#DDD8ED] hover:bg-[#F1EFF8] hover:text-[#8179B2] active:scale-95"
                    >
                        <Menu size={22} strokeWidth={2} />
                    </button>

                    <div className="text-[22px] font-extrabold tracking-tight text-[#343447]">
                        Play<span className="text-[#8B86B8]">Vault</span>
                    </div>

                </div>

                {/* Search Bar */}
                <div className="mx-auto flex w-full max-w-107.5 items-center gap-3 rounded-full border border-[#E5E1F0] bg-white/80 px-4 py-3 shadow-[0_3px_12px_rgba(100,90,140,0.05)] backdrop-blur-xl transition-all duration-300 hover:border-[#BDB5D8] hover:shadow-[0_5px_20px_rgba(139,134,184,0.12)] focus-within:border-[#9B91C5] focus-within:shadow-[0_0_0_3px_rgba(139,134,184,0.12)]">

                    <Search size={19} className="shrink-0 text-[#9691AA]" />

                    <input
                        type="text"
                        placeholder="Search games, genres, platforms..."
                        className="w-full bg-transparent text-sm text-[#343447] outline-none placeholder:text-[#AAA6B8]"
                    />

                    <span className="hidden rounded-md border border-[#EAE7F1] bg-[#F7F6FA] px-2 py-1 text-[10px] font-medium text-[#9691AA] sm:block">
                        /
                    </span>

                </div>

                {/* Right Section */}
                <div className="flex shrink-0 items-center gap-4">

                    {/* Notifications */}
                    <button
                        type="button"
                        aria-label="Notifications"
                        className="group relative flex h-11 w-11 items-center justify-center rounded-xl border border-transparent text-[#625E78] transition-all duration-300 hover:border-[#E4DFF0] hover:bg-[#F2F0F8] hover:text-[#8B86B8] hover:shadow-[0_5px_15px_rgba(139,134,184,0.12)]"
                    >
                        <Bell size={21} strokeWidth={1.8} className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />

                        <span className="absolute right-2.5 top-2.25 h-2 w-2 rounded-full border-2 border-white bg-[#9B75D0] shadow-sm" />
                    </button>

                    {/* Profile Dropdown */}
                    <div className="relative">

                        <button
                            type="button"
                            onClick={() => setProfileOpen(!profileOpen)}
                            className="group flex items-center gap-2 rounded-full border border-transparent py-1 pl-1 pr-2 transition-all duration-300 hover:border-[#E8E3F1] hover:bg-[#F5F3F9] hover:shadow-[0_5px_15px_rgba(139,134,184,0.10)]"
                        >

                            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-linear-to-br from-[#C8BDE4] to-[#8B86B8] text-sm font-bold text-white shadow-md ring-1 ring-[#E8E3F1] transition-transform duration-300 group-hover:scale-105">
                                <UserRound size={21} />
                            </div>

                            <ChevronDown
                                size={17}
                                className={`text-[#77738C] transition-transform duration-300 ${profileOpen ? "rotate-180" : ""}`}
                            />

                        </button>

                        {/* Dropdown Menu */}
                        {profileOpen && (
                            <div className="absolute right-0 top-full mt-3 w-52 overflow-hidden rounded-2xl border border-[#E9E5F1] bg-white/95 p-2 shadow-[0_15px_40px_rgba(52,52,71,0.13)] backdrop-blur-2xl">

                                <div className="border-b border-[#F0EDF5] px-3 py-3">
                                    <p className="text-sm font-bold text-[#343447]">
                                        My Account
                                    </p>
                                    <p className="mt-1 text-xs text-[#9691AA]">
                                        PlayVault Member
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setProfileOpen(false)}
                                    className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#625E78] transition-all duration-200 hover:bg-[#F1EFF8] hover:text-[#8179B2]"
                                >
                                    <UserRound size={17} />
                                    My Profile
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setProfileOpen(false)}
                                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#625E78] transition-all duration-200 hover:bg-[#F1EFF8] hover:text-[#8179B2]"
                                >
                                    <Settings size={17} />
                                    Settings
                                </button>

                                <div className="my-2 h-px bg-[#F0EDF5]" />

                                <button
                                    type="button"
                                    onClick={() => setProfileOpen(false)}
                                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#B66A79] transition-all duration-200 hover:bg-[#FFF0F2]"
                                >
                                    <LogOut size={17} />
                                    Logout
                                </button>

                            </div>
                        )}

                    </div>

                </div>

            </div>

        </header>
    );
}
