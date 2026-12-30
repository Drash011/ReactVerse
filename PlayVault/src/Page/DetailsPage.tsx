
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Gamepad2,
  Monitor,
  Gamepad,
  Sparkles,
  Layers3,
  IndianRupee,
  Hash,
  CheckCircle2,
  Star,
} from "lucide-react";

import type { gameDataType } from "./AddPage";

function DetailsPage() {
  const navigate = useNavigate();
  const { GameId } = useParams();

  const [game] = useState<gameDataType | undefined>(() => {
    const allGames: gameDataType[] = JSON.parse(
      localStorage.getItem("allGames") || "[]"
    );

    return allGames.find((item) => item.id === Number(GameId));
  });

  if (!game) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center bg-[#F5F6FA] px-5 text-center">
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-[30px] bg-[#EEE4FA] text-[#9250D0] shadow-lg shadow-purple-100">
          <Gamepad2 size={45} />
        </div>

        <h2 className="text-2xl font-extrabold text-[#302747]">
          Game Not Found
        </h2>

        <p className="mt-2 text-sm text-[#91879E]">
          The game you're looking for doesn't exist.
        </p>

        <button
          onClick={() => navigate("/home")}
          className="mt-6 rounded-xl bg-linear-to-r from-[#9250D0] to-[#B47AE9] px-6 py-3 font-bold text-white shadow-lg shadow-purple-200 transition-all duration-300 hover:-translate-y-1"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const details = [
    {
      label: "Game ID",
      value: game.id,
      icon: Hash,
    },
    {
      label: "Category",
      value: game.game_category || "Not specified",
      icon: Layers3,
    },
    {
      label: "Price",
      value: game.game_price ? `₹${game.game_price}` : "Free",
      icon: IndianRupee,
    },
    {
      label: "Release Date",
      value: game.game_date || "Not specified",
      icon: CalendarDays,
    },
    {
      label: "Platform",
      value: game.game_plateform || "Not specified",
      icon: Monitor,
    },
    {
      label: "Game Type",
      value: game.game_type || "Not specified",
      icon: Gamepad,
    },
  ];

  return (
    <div className="min-h-screen w-full overflow-hidden bg-[#F6F5FA] px-4 py-6 sm:px-6 lg:px-10">

      {/* Top Navigation */}
      <div className="mx-auto mb-5 flex max-w-[1250px] items-center justify-between">

        <button
          onClick={() => navigate("/home")}
          className="group flex items-center gap-2 rounded-xl border border-[#E5D8F1] bg-white/90 px-5 py-3 text-sm font-bold text-[#40334F] shadow-[0_4px_15px_rgba(70,40,100,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-x-1 hover:border-[#B994E1] hover:text-[#9250D0]"
        >
          <ArrowLeft
            size={18}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          Back to Home
        </button>

        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[2px] text-[#9250D0] sm:text-sm">
          <Gamepad2 size={20} />
          Game Details
        </div>

      </div>

      {/* Main Container */}
      <div className="mx-auto max-w-[1250px]">

        {/* Hero Banner */}
        <section className="group relative isolate min-h-[340px] overflow-hidden rounded-[28px] border border-[#E4D5F3] bg-linear-to-br from-[#F8EEFF] via-[#E9D8FC] to-[#D5C0F2] shadow-[0_15px_45px_rgba(117,69,165,0.12)] sm:min-h-[370px]">

          {/* Background Image */}
          {game.game_image ? (
            <img
              src={game.game_image}
              alt={game.game_title}
              className="absolute inset-0 -z-20 h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-[1.025]"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          ) : (
            <div className="absolute inset-0 -z-20 flex items-center justify-center text-[#A77BCB]">
              <Gamepad2 size={100} />
            </div>
          )}

          {/* Hero Overlay */}
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#F5EAFE]/95 via-[#F5EAFE]/85 to-[#F5EAFE]/5" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#45245F]/15 to-transparent" />

          {/* Decorative Shapes */}
          <div className="absolute -left-20 -top-24 -z-10 h-72 w-72 rounded-full bg-[#BD83ED]/25 blur-[80px]" />
          <div className="absolute -bottom-32 left-[35%] -z-10 h-72 w-72 rounded-full bg-[#A34BE0]/20 blur-[90px]" />

          <div className="relative flex min-h-[340px] flex-col justify-between p-6 sm:min-h-[370px] sm:p-9 lg:p-11">

            {/* Category */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#A95CE0]/50 bg-white/75 px-4 py-2 text-xs font-extrabold text-[#7035A8] shadow-sm backdrop-blur-xl">
                <Gamepad2 size={16} />
                {game.game_category || "Uncategorized"}
              </span>
            </div>

            {/* Hero Text */}
            <div className="max-w-[540px]">

              <div className="mb-3 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[3px] text-[#9250D0]">
                <Sparkles size={15} />
                PlayVault Collection
              </div>

              <h1 className="text-4xl font-black leading-[1.08] tracking-tight text-[#30204D] sm:text-5xl lg:text-[58px]">
                {game.game_title}
              </h1>

              <p className="mt-4 line-clamp-3 max-w-[480px] text-sm font-medium leading-7 text-[#59466D] sm:text-base">
                {game.game_description ||
                  "Discover everything about this game in your PlayVault collection."}
              </p>

              {/* Hero Tags */}
              <div className="mt-5 flex flex-wrap gap-3">

                <span className="flex items-center gap-2 rounded-xl border border-white/70 bg-white/80 px-4 py-2.5 text-sm font-extrabold text-[#6F35A5] shadow-sm backdrop-blur-lg">
                  <IndianRupee size={16} />
                  {game.game_price || "Free"}
                </span>

                <span className="flex items-center gap-2 rounded-xl border border-white/70 bg-white/80 px-4 py-2.5 text-sm font-bold text-[#59466D] shadow-sm backdrop-blur-lg">
                  <Gamepad size={16} />
                  {game.game_type || "Game"}
                </span>

              </div>

            </div>

          </div>
        </section>

        {/* Details Content */}
        <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">

          {/* Left Game Cover */}
          <aside className="mx-auto w-full max-w-[220px] lg:sticky lg:top-24">

            <div className="group relative overflow-hidden rounded-[25px] border-[5px] border-white bg-[#EDE2F7] shadow-[0_15px_35px_rgba(99,57,137,0.16)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_45px_rgba(146,80,208,0.22)]">

              {game.game_image ? (
                <img
                  src={game.game_image}
                  alt={`${game.game_title} cover`}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <div className="flex aspect-[3/4] items-center justify-center text-[#9250D0]">
                  <Gamepad2 size={65} />
                </div>
              )}

              <div className="absolute inset-0 bg-linear-to-t from-[#302044]/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            </div>

            <div className="mt-4 rounded-2xl border border-[#E8DCF3] bg-white/80 p-4 text-center shadow-sm backdrop-blur-lg">
              <div className="mb-1 flex items-center justify-center gap-2 text-[#9250D0]">
                <Star size={15} />
                <span className="text-[10px] font-extrabold uppercase tracking-[2px]">
                  PlayVault Game
                </span>
              </div>

              <p className="line-clamp-1 text-sm font-extrabold text-[#40334F]">
                {game.game_title}
              </p>
            </div>

          </aside>

          {/* Right Information */}
          <main className="min-w-0 rounded-[25px] border border-[#E9E0F1] bg-white/85 p-5 shadow-[0_10px_35px_rgba(73,43,101,0.06)] backdrop-blur-xl sm:p-7 lg:p-8">

            {/* Game Information Header */}
            <div className="mb-6 flex items-center gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[#F0E3FC] to-[#E4D0F7] text-[#9250D0] shadow-sm">
                <Layers3 size={23} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-[#302747] sm:text-2xl">
                  Game Information
                </h2>

                <p className="mt-1 text-xs text-[#968AA2] sm:text-sm">
                  Complete details about this game
                </p>
              </div>

            </div>

            {/* Information Cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">

              {details.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    style={{ animationDelay: `${index * 70}ms` }}
                    className="group relative overflow-hidden rounded-2xl border border-[#E9DDF3] bg-linear-to-br from-[#FCFAFE] to-[#F8F1FD] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#BE92E6] hover:shadow-[0_10px_25px_rgba(146,80,208,0.12)] animate-[cardEnter_0.5s_ease-out_both]"
                  >

                    <div className="flex items-center gap-3">

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[#F0E1FC] to-[#E8D5F8] text-[#9250D0] shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:from-[#9250D0] group-hover:to-[#B47AE9] group-hover:text-white">
                        <Icon size={22} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-[#8F819E]">
                          {item.label}
                        </p>

                        <p className="mt-1 break-words text-sm font-extrabold text-[#352547] sm:text-base">
                          {item.value}
                        </p>
                      </div>

                    </div>

                  </div>
                );
              })}

            </div>

            {/* Divider */}
            <div className="my-6 h-px w-full bg-linear-to-r from-transparent via-[#DCC8EF] to-transparent" />

            {/* Features Header */}
            <div className="mb-5 flex items-center gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[#F0E3FC] to-[#E4D0F7] text-[#9250D0] shadow-sm">
                <Sparkles size={23} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-[#302747] sm:text-2xl">
                  Game Features
                </h2>

                <p className="mt-1 text-xs text-[#968AA2] sm:text-sm">
                  Features and supported capabilities
                </p>
              </div>

            </div>

            {/* Features */}
            {game.game_features?.length > 0 ? (
              <div className="flex flex-wrap gap-3">

                {game.game_features.map((feature, index) => (
                  <div
                    key={index}
                    style={{ animationDelay: `${index * 50}ms` }}
                    className="group flex items-center gap-2 rounded-xl border border-[#DFCDF0] bg-linear-to-br from-[#FCF9FF] to-[#F4EAFB] px-4 py-3 text-xs font-bold text-[#68458B] shadow-[0_3px_10px_rgba(111,67,153,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#B77DE2] hover:bg-[#9250D0] hover:text-dark hover:shadow-[0_8px_20px_rgba(146,80,208,0.18)] sm:text-sm animate-[cardEnter_0.5s_ease-out_both]"
                  >
                    <CheckCircle2
                      size={17}
                      className="shrink-0 text-[#9250D0] transition-colors group-hover:text-dark"
                    />

                    {feature}
                  </div>
                ))}

              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#DCCCEB] bg-[#FCFAFE] p-7 text-center">
                <Sparkles
                  size={25}
                  className="mx-auto mb-3 text-[#B18BD6]"
                />

                <p className="text-sm font-semibold text-[#91879E]">
                  No features have been added yet.
                </p>
              </div>
            )}

            {/* Bottom Action */}
            <div className="mt-8 flex flex-col gap-4 border-t border-[#EEE6F4] pt-6 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <p className="text-sm font-extrabold text-[#40334F]">
                  Explore More Games
                </p>

                <p className="mt-1 text-xs text-[#9A90A4]">
                  Discover your complete game collection.
                </p>
              </div>

              <button
                onClick={() => navigate("/view-page")}
                className="group flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#A04BE0] to-[#B96AE9] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_8px_20px_rgba(146,80,208,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_25px_rgba(146,80,208,0.32)] active:scale-95"
              >
                View All Games

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

            </div>

          </main>

        </div>

        {/* Bottom Decoration */}
        <div className="mt-8 h-2 overflow-hidden rounded-full bg-linear-to-r from-[#D9B9F2] via-[#A65BE0] to-[#E4C8F9] opacity-70" />

      </div>
    </div>
  );
}

export default DetailsPage;
