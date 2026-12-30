import { useState } from "react";
import { useNavigate } from "react-router";
import { Gamepad2, Plus, ArrowUpRight } from "lucide-react";
import type { gameDataType } from "./AddPage";

function HomePage() {
  const navigate = useNavigate();

  // Get the same games saved in localStorage
  const [games] = useState<gameDataType[]>(() => {
    return JSON.parse(localStorage.getItem("allGames") || "[]");
  });

  return (
    <div className="min-h-screen w-full bg-[#F5F6FA] px-4 py-8 sm:px-6 lg:px-10">

      {/* Page Header */}
      <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#9250D0]">
            Your Gaming Universe
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#302747] sm:text-4xl">
            Welcome to PlayVault
          </h1>

          <p className="mt-2 text-sm text-[#81788F] sm:text-base">
            Explore your collection and discover your next adventure.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/add-page")}
          className="group flex items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-[#9250D0] to-[#B47AE9] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-300 active:scale-95"
        >
          <Plus
            size={19}
            className="transition-transform duration-300 group-hover:rotate-90"
          />
          Add New Game
        </button>
      </div>

      {/* Collection Heading */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#302747]">
            Your Game Collection
          </h2>

          <p className="mt-1 text-sm text-[#938A9F]">
            Explore all your saved games.
          </p>
        </div>

        <div className="rounded-xl border border-[#E8DFF3] bg-white px-4 py-2.5 shadow-sm">
          <span className="text-sm font-bold text-[#55466D]">
            {games.length} Games
          </span>
        </div>
      </div>

      {/* Empty State */}
      {games.length === 0 ? (
        <div className="flex min-h-[400px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#D8C8EB] bg-white/70 px-5 text-center">

          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#F0E6FC] text-[#9250D0]">
            <Gamepad2 size={38} />
          </div>

          <h3 className="text-xl font-bold text-[#302747]">
            Your collection is empty
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-[#91879E]">
            Start building your gaming collection by adding your first game.
          </p>

          <button
            type="button"
            onClick={() => navigate("/add-page")}
            className="mt-6 flex items-center gap-2 rounded-xl bg-[#9250D0] px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#7E3FBD] hover:shadow-lg hover:shadow-purple-200"
          >
            <Plus size={18} />
            Add Your First Game
          </button>
        </div>
      ) : (

        /* Game Cards */
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {games.map((game, index) => (
            <div
              key={game.id}
              style={{ animationDelay: `${index * 80}ms` }}
              className="group overflow-hidden rounded-3xl border border-[#E9E1F2] bg-white shadow-[0_8px_30px_rgba(48,39,71,0.05)] transition-all duration-500 hover:-translate-y-2 hover:border-[#C6A4E8] hover:shadow-[0_20px_45px_rgba(146,80,208,0.16)] animate-[cardEnter_0.6s_ease-out_both]"
            >

              {/* Game Image */}
              <div className="relative h-60 overflow-hidden bg-linear-to-br from-[#EDE4F8] to-[#DCD0EF]">

                {game.game_image ? (
                  <img
                    src={game.game_image}
                    alt={game.game_title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-[#A17AC8]">
                    <Gamepad2 size={55} />
                  </div>
                )}

                {/* Category Badge - Top Left */}
                <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-[#302747]/75 px-4 py-2 text-xs font-bold text-white shadow-lg backdrop-blur-md">
                  {game.game_category || "Uncategorized"}
                </span>
              </div>

              {/* Card Content */}
              <div className="p-5">

                {/* Game Title */}
                <h3 className="line-clamp-1 text-xl font-extrabold text-[#302747] transition-colors duration-300 group-hover:text-[#9250D0]">
                  {game.game_title}
                </h3>

                {/* Game Description */}
                <p className="mt-3 line-clamp-3 min-h-[60px] text-sm leading-6 text-[#91879E]">
                  {game.game_description || "Explore this exciting game."}
                </p>

                {/* View Details Button */}
                <button
                  type="button"
                  onClick={() => navigate(`/detail-page/${game.id}`)}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#F1E8FB] px-4 py-3 text-sm font-bold text-[#9250D0] transition-all duration-300 hover:bg-[#9250D0] hover:text-white hover:shadow-lg hover:shadow-purple-200 active:scale-95"
                >
                  View Details

                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>

              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default HomePage;
