
import { useEffect, useState } from "react";
import type { gameDataType } from "./AddPage";
import { useNavigate } from "react-router";
import {
  Plus,
  Pencil,
  Trash2,
  Gamepad2,
  Layers3,
  CalendarDays,
  Monitor,
  Tag,
  IndianRupee,
  CheckCircle2,
  Sparkles,
  ChevronRight,
} from "lucide-react";

export default function ViewPage() {
  const [games, setGames] = useState<gameDataType[]>(
    JSON.parse(localStorage.getItem("allGames") || "[]")
  );

  const [showDeleteToast, setShowDeleteToast] = useState(false);

  const navigate = useNavigate();

  const deleteGame = (id: number) => {
    const updateGames = games.filter((game) => game.id !== id);

    setGames(updateGames);
    localStorage.setItem("allGames", JSON.stringify(updateGames));

    setShowDeleteToast(true);
  };

  useEffect(() => {
    if (showDeleteToast) {
      const timer = setTimeout(() => {
        setShowDeleteToast(false);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [showDeleteToast]);

  return (
    <div className="relative min-h-full overflow-hidden bg-[#F6F5FA] px-3 py-6 sm:px-6 lg:px-8">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-[#C7A2FF]/20 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-20 left-10 h-72 w-72 rounded-full bg-[#A77BE8]/15 blur-[100px]" />

      {/* Page Header */}
      <div className="relative mb-8 flex flex-wrap items-center justify-between gap-5">

        <div className="flex items-center gap-4">
          <div className="group flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[#B34DF1] to-[#7131C9] text-white shadow-[0_8px_25px_rgba(139,70,220,0.30)] transition-all duration-500 hover:-translate-y-1 hover:rotate-6 hover:scale-110 hover:shadow-[0_12px_30px_rgba(139,70,220,0.40)]">
            <Layers3 size={28} className="transition-transform duration-500 group-hover:scale-110" />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#28164E] sm:text-3xl">
              View <span className="bg-linear-to-r from-[#B04BF1] to-[#7131C9] bg-clip-text text-transparent">Games</span>
            </h1>
            <p className="mt-1 text-sm font-medium text-[#81758F]">
              Manage and explore your game collection.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate("/add-page")}
          className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-[#B04BF1] to-[#7024C5] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_25px_rgba(137,55,210,0.25)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_12px_30px_rgba(137,55,210,0.40)] active:scale-95"
        >
          <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          <Plus size={19} className="relative transition-transform duration-300 group-hover:rotate-90" />
          <span className="relative">Add Games</span>
        </button>

      </div>

      {/* Collection Card */}
      <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-white/85 shadow-[0_15px_50px_rgba(112,73,168,0.10)] backdrop-blur-2xl">

        {/* Collection Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E9DDF5] px-4 py-5 sm:px-7">

          <div>
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#32145F]">
              Game Collection
              <Sparkles size={16} className="text-[#B17BE5]" />
            </h2>
            <p className="mt-1 text-xs font-medium text-[#9185A4]">
              All your saved games in one place.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-[#E4D8F5] bg-[#F8F4FF] px-4 py-2 transition-all duration-300 hover:border-[#C9A6EE] hover:bg-[#F1E5FF]">
            <Gamepad2 size={16} className="text-[#9250D0]" />
            <span className="text-xs font-bold text-[#7040A9]">
              {games.length} Games
            </span>
          </div>

        </div>

        {games.length > 0 ? (
          <>
            {/* Desktop Table */}
            <div className="hidden w-full lg:block">

              <table className="w-full table-fixed border-collapse text-left">

                <colgroup>
                  <col className="w-[4%]" />
                  <col className="w-[7%]" />
                  <col className="w-[8%]" />
                  <col className="w-[12%]" />
                  <col className="w-[9%]" />
                  <col className="w-[7%]" />
                  <col className="w-[9%]" />
                  <col className="w-[9%]" />
                  <col className="w-[8%]" />
                  <col className="w-[13%]" />
                  <col className="w-[14%]" />
                </colgroup>

                <thead>
                  <tr className="bg-linear-to-r from-[#F5EDFF] via-[#F9F5FF] to-[#F1E7FF]">
                    {[
                      "No",
                      "ID",
                      "Image",
                      "Game Title",
                      "Category",
                      "Price",
                      "Release Date",
                      "Platform",
                      "Type",
                      "Features",
                      "Action",
                    ].map((heading) => (
                      <th
                        key={heading}
                        className="border-b border-[#E7D9F5] px-2 py-4 text-[10px] font-extrabold uppercase tracking-wide text-[#65418D] xl:px-3 xl:text-[11px]"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {games.map((game, index) => (
                    <tr
                      key={game.id}
                      className="group border-b border-[#F0EAF7] transition-all duration-300 hover:bg-linear-to-r hover:from-[#F8F1FF] hover:via-[#FCFAFF] hover:to-[#F5ECFF]"
                    >

                      <td className="px-2 py-4 text-xs font-bold text-[#8A789F]">
                        {String(index + 1).padStart(2, "0")}
                      </td>

                      <td className="px-2 py-4">
                        <span className="inline-flex rounded-md border border-[#E9D9FA] bg-[#F8F2FF] px-2 py-1 text-[10px] font-bold text-[#8144BE] transition-all duration-300 group-hover:border-[#C9A4ED] group-hover:bg-[#EFE0FF]">
                          #{game.id}
                        </span>
                      </td>

                      <td className="px-2 py-4">
                        <div className="h-14 w-11 overflow-hidden rounded-lg border border-[#E5D7F5] bg-[#F1E5FF] shadow-sm transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_5px_15px_rgba(146,80,208,0.25)]">
                          <img
                            src={game.game_image}
                            alt={game.game_title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-125"
                          />
                        </div>
                      </td>

                      <td className="px-2 py-4">
                        <p className="wrap-break-word  text-xs font-extrabold text-[#32145F] transition-colors duration-300 group-hover:text-[#9250D0]">
                          {game.game_title}
                        </p>
                        <p className="mt-1 line-clamp-2 text-[10px] text-[#A092B0]">
                          {game.game_description}
                        </p>
                      </td>

                      <td className="px-2 py-4">
                        <span className="inline-block wrap-break-word rounded-lg bg-[#F4EBFF] px-2 py-1 text-[10px] font-bold text-[#8144BE] transition-all duration-300 group-hover:bg-[#EBD9FF]">
                          {game.game_category}
                        </span>
                      </td>

                      <td className="px-2 py-4">
                        <span className="flex items-center gap-0.5 text-xs font-extrabold text-[#39245C]">
                          <IndianRupee size={11} />
                          {game.game_price}
                        </span>
                      </td>

                      <td className="wrap-break-word px-2 py-4 text-[10px] font-semibold text-[#78698C]">
                        {game.game_date}
                      </td>

                      <td className="wrap-break-word px-2 py-4 text-[10px] font-bold text-[#55436E]">
                        {game.game_plateform}
                      </td>

                      <td className="px-2 py-4">
                        <span className="inline-block wrap-break-word rounded-lg border border-[#E7DDF3] bg-white px-2 py-1 text-[10px] font-semibold text-[#68469A]">
                          {game.game_type}
                        </span>
                      </td>

                      {/* Feature Badges: First 3 + Remaining Count */}
                      <td className="px-2 py-4">
                        <div className="flex flex-wrap items-center gap-1">
                          {game.game_features.slice(0, 3).map((feature, i) => (
                            <span
                              key={i}
                              className="rounded-md border border-[#E8DDF5] bg-[#F8F3FF] px-1.5 py-1 text-[9px] font-semibold text-[#7953A6] transition-all duration-300 hover:border-[#BB91E7] hover:bg-[#EDDEFF]"
                            >
                              {feature}
                            </span>
                          ))}

                          {game.game_features.length > 3 && (
                            <span
                              title={game.game_features.slice(3).join(", ")}
                              className="cursor-help rounded-md border border-[#D8C2F0] bg-[#EEE3FC] px-1.5 py-1 text-[9px] font-extrabold text-[#7842B0] transition-all duration-300 hover:bg-[#DEC9F8]"
                            >
                              +{game.game_features.length - 3}
                            </span>
                          )}

                          {game.game_features.length === 0 && (
                            <span className="text-[10px] text-[#A092B0]">
                              No features
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-2 py-4">
                        <div className="flex items-center gap-2">

                          <button
                            type="button"
                            title="Edit Game"
                            onClick={() => navigate(`/edit-page/${game.id}`)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCC8F5] bg-[#F4EBFF] text-[#8144BE] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-[#A879E8] hover:bg-[#E9D6FF] hover:shadow-[0_5px_15px_rgba(146,80,208,0.20)] active:scale-90"
                          >
                            <Pencil size={14} />
                          </button>

                          <button
                            type="button"
                            title="Delete Game"
                            onClick={() => deleteGame(game.id)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#FFD7D7] bg-[#FFF3F3] text-[#E05252] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-red-300 hover:bg-red-100 hover:shadow-[0_5px_15px_rgba(220,70,70,0.15)] active:scale-90"
                          >
                            <Trash2 size={14} />
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

            {/* Tablet and Mobile Cards */}
            <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:hidden">

              {games.map((game, index) => (
                <div
                  key={game.id}
                  className="group relative overflow-hidden rounded-2xl border border-[#E8DDF5] bg-white/90 p-4 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#C5A1EC] hover:shadow-[0_15px_35px_rgba(112,73,168,0.14)]"
                >

                  <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#DCC5FF]/20 blur-2xl transition-all duration-500 group-hover:bg-[#C59AF5]/35" />

                  {/* Game Header */}
                  <div className="relative flex min-w-0 gap-3">

                    <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-[#E5D7F5] bg-[#F1E5FF] shadow-sm">
                      <img
                        src={game.game_image}
                        alt={game.game_title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#F4EBFF] px-2.5 py-1 text-[10px] font-bold text-[#8144BE]">
                          #{game.id}
                        </span>
                        <span className="text-[10px] font-semibold text-[#9A8BAA]">
                          Game {index + 1}
                        </span>
                      </div>

                      <h3 className="wrap-break-word text-base font-extrabold text-[#32145F] transition-colors duration-300 group-hover:text-[#9250D0]">
                        {game.game_title}
                      </h3>

                      <p className="mt-1 text-xs font-semibold text-[#9250D0]">
                        {game.game_category}
                      </p>

                      <p className="mt-2 flex items-center gap-1 text-sm font-extrabold text-[#39245C]">
                        <IndianRupee size={13} />
                        {game.game_price}
                      </p>
                    </div>

                  </div>

                  {/* Game Details */}
                  <div className="relative mt-4 grid grid-cols-2 gap-3 border-t border-[#EEE6F6] pt-4">

                    <div className="min-w-0">
                      <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-[#A091B1]">
                        Release Date
                      </p>
                      <p className="flex items-center gap-1.5 wrap-break-word text-xs font-semibold text-[#55436E]">
                        <CalendarDays size={13} className="shrink-0 text-[#9860CC]" />
                        {game.game_date}
                      </p>
                    </div>

                    <div className="min-w-0">
                      <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-[#A091B1]">
                        Platform
                      </p>
                      <p className="flex items-center gap-1.5 wrap-break-word text-xs font-semibold text-[#55436E]">
                        <Monitor size={13} className="shrink-0 text-[#9860CC]" />
                        {game.game_plateform}
                      </p>
                    </div>

                    <div className="min-w-0">
                      <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-[#A091B1]">
                        Game Type
                      </p>
                      <p className="wrap-break-word text-xs font-semibold text-[#68469A]">
                        {game.game_type}
                      </p>
                    </div>

                    <div className="min-w-0">
                      <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-[#A091B1]">
                        Features
                      </p>
                      <p className="wrap-break-word text-xs font-semibold text-[#68469A]">
                        {game.game_features.length} Features
                      </p>
                    </div>

                  </div>

                  {/* Feature Badges */}
                  <div className="relative mt-4 border-t border-[#EEE6F6] pt-3">
                    <p className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-[#A091B1]">
                      <Tag size={12} />
                      Game Features
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {game.game_features.slice(0, 3).map((feature, i) => (
                        <span
                          key={i}
                          className="rounded-md border border-[#E8DDF5] bg-[#F8F3FF] px-2 py-1 text-[10px] font-semibold text-[#7953A6] transition-all duration-300 hover:border-[#BB91E7] hover:bg-[#EDDEFF]"
                        >
                          {feature}
                        </span>
                      ))}

                      {game.game_features.length > 3 && (
                        <span
                          title={game.game_features.slice(3).join(", ")}
                          className="cursor-help rounded-md border border-[#D8C2F0] bg-[#EEE3FC] px-2 py-1 text-[10px] font-extrabold text-[#7842B0]"
                        >
                          +{game.game_features.length - 3} more
                        </span>
                      )}

                      {game.game_features.length === 0 && (
                        <span className="text-xs text-[#A092B0]">
                          No features added
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="relative mt-4 border-t border-[#EEE6F6] pt-3">
                    <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-[#A091B1]">
                      Description
                    </p>

                    <p className="wrap-break-word text-xs leading-5 text-[#82758F]">
                      {game.game_description}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="relative mt-4 flex gap-2 border-t border-[#EEE6F6] pt-4">

                    <button
                      type="button"
                      onClick={() => navigate(`/edit-page/${game.id}`)}
                      className="group/edit flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#DCC8F5] bg-[#F4EBFF] py-2.5 text-xs font-bold text-[#8144BE] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B78BE6] hover:bg-[#E9D6FF] hover:shadow-[0_5px_15px_rgba(146,80,208,0.15)] active:scale-95"
                    >
                      <Pencil size={14} className="transition-transform duration-300 group-hover/edit:rotate-[-10deg]" />
                      Edit Game
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteGame(game.id)}
                      className="group/delete flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#FFD7D7] bg-[#FFF3F3] py-2.5 text-xs font-bold text-[#E05252] transition-all duration-300 hover:-translate-y-0.5 hover:border-red-300 hover:bg-red-100 hover:shadow-[0_5px_15px_rgba(220,70,70,0.12)] active:scale-95"
                    >
                      <Trash2 size={14} className="transition-transform duration-300 group-hover/delete:scale-110" />
                      Delete Game
                    </button>

                  </div>

                </div>
              ))}

            </div>
          </>
        ) : (

          /* Empty State */
          <div className="flex min-h-100 flex-col items-center justify-center px-5 py-14 text-center">

            <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-[28px] border border-[#E5D3FA] bg-linear-to-br from-[#F1E3FF] to-[#D9BCFA] text-[#8242C3] shadow-[0_10px_30px_rgba(146,80,208,0.12)] transition-all duration-500 hover:rotate-6 hover:scale-110">
              <Gamepad2 size={48} strokeWidth={1.5} />
            </div>

            <h3 className="text-xl font-extrabold text-[#32145F]">
              No Games Found
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[#9185A4]">
              Your game collection is empty. Start adding games to build your collection.
            </p>

            <button
              type="button"
              onClick={() => navigate("/add-page")}
              className="group mt-6 flex items-center gap-2 rounded-full bg-linear-to-r from-[#B04BF1] to-[#7024C5] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-purple-500/20 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-purple-500/35 active:scale-95"
            >
              <Plus size={18} className="transition-transform duration-300 group-hover:rotate-90" />
              Add Your First Game
              <ChevronRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>

          </div>

        )}

        {/* Bottom Footer */}
        {games.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E9DDF5] bg-[#FCFAFF] px-5 py-4 sm:px-7">
            <p className="text-xs font-medium text-[#9185A4]">
              Showing <span className="font-bold text-[#7040A9]">{games.length}</span> games in your collection
            </p>

            <div className="flex items-center gap-2 text-xs font-semibold text-[#8B78A5]">
              <Gamepad2 size={15} />
              Collection Overview
            </div>
          </div>
        )}

      </div>

      {/* Delete Success Toast */}
      {showDeleteToast && (
        <div className="fixed right-5 top-5 z-9999 animate-[slideIn_0.4s_ease-out]">

          <div className="relative flex min-w-70 items-center gap-3 overflow-hidden rounded-2xl border border-green-100 bg-white/95 px-5 py-4 shadow-[0_12px_40px_rgba(34,197,94,0.15)] backdrop-blur-xl">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-500">
              <CheckCircle2 size={23} />
            </div>

            <div>
              <h3 className="text-sm font-extrabold text-[#32145F]">
                Game Deleted!
              </h3>
              <p className="mt-1 text-xs font-medium text-[#9185A4]">
                Game deleted successfully.
              </p>
            </div>

            <div className="absolute bottom-0 left-0 h-1 w-full bg-green-100">
              <div className="h-full w-full origin-left animate-[toastProgress_2s_linear_forwards] bg-green-500" />
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
