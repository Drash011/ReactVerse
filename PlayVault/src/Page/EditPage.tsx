import {
  Plus,
  Gamepad2,
  Type,
  Layers3,
  IndianRupee,
  CalendarDays,
  Monitor,
  Link,
  PencilLine,
  RotateCcw,
  ChevronDown,
  Sparkles,
  Image as ImageIcon,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import type { gameDataType } from "./AddPage";
import { useNavigate, useParams } from "react-router";


export default function EditPage() {

  const { GameId } = useParams();
  const navigate = useNavigate();

  const [games, setGames] = useState<gameDataType>(() => {
    const allGames: gameDataType[] = JSON.parse(localStorage.getItem("allGames") || "[]");

    const findGame = allGames.find((games) => games.id === Number(GameId));

    return findGame || {
      id: Math.floor(10000 + Math.random() * 99999),
      game_title: "",
      game_category: "",
      game_price: "",
      game_date: "",
      game_plateform: "",
      game_type: "",
      game_features: [],
      game_image: "",
      game_description: "",
    };
  });

  useEffect(() => {
    const allGames: gameDataType[] = JSON.parse(localStorage.getItem("allGames") || "[]");

    if (allGames.length === 0) {
      navigate(-1);
    }
  }, [GameId, navigate]);

  const [errorMsg, setErrorMsg] = useState<any>({});


  const validation = () => {
    const error: any = {};

    if (!games.game_title) {
      error.game_title = "Game Title is required";
    }

    if (!games.game_category) {
      error.game_category = "Game Category is required";
    }

    if (!games.game_price) {
      error.game_price = "Game Price is required";
    }

    if (!games.game_date) {
      error.game_date = "Game Released Date is required";
    }

    if (!games.game_plateform) {
      error.game_plateform = "Game Plateform is required";
    }

    if (!games.game_type) {
      error.game_type = "Game Type is required";
    }

    if (games.game_features.length === 0) {
      error.game_features = "Please select at least one game feature";
    }

    if (!games.game_image) {
      error.game_image = "Game Image is required";
    }

    if (!games.game_description) {
      error.game_description = "Game Description is required";
    }

    setErrorMsg(error);

    return Object.keys(error).length;
  };

  function updateGame(event: any) {
    event.preventDefault();

    if (validation() !== 0) {
      return;
    }

    let allGames: gameDataType[] = JSON.parse(localStorage.getItem("allGames") || "[]");
    allGames = allGames.map((g) => {
      if (g.id === Number(GameId)) {
        return games;
      }

      return g;
    });

    localStorage.setItem("allGames", JSON.stringify(allGames));

    navigate("/view-page");
  }

  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [showToast]);


  const setOnChange = (event: any) => {
    const name = event.target.name;
    const value = event.target.value;

    if (name !== "game_features") {
      setGames(state => ({ ...state, [name]: value }));
    } else {
      const checked = event.target.checked;

      setGames(state => ({
        ...state,
        [name]: checked
          ? [...state.game_features, value]
          : state.game_features.filter(feature => feature !== value)
      }));
    }
  };

  const categories = [
    "Action",
    "Adventure",
    "Racing",
    "Sports",
    "Role Playing (RPG)",
    "Simulation",
    "Strategy",
    "Puzzle",
    "Horror",
    "Fighting",
  ];

  const platforms = [
    "PC",
    "PlayStation 5",
    "PlayStation 4",
    "Xbox Series X/S",
    "Xbox One",
    "Nintendo Switch",
    "Android",
    "iOS",
  ];

  const gameTypes = [
    "Single Player",
    "Two Player",
    "Multiplayer",
    "Co-op",
  ];

  const gameFeatures = [
    "HDR",
    "Ray Tracing",
    "Controller Support",
    "Cross-Platform",
    "Cloud Save",
    "Achievements",
    "Online Multiplayer",
    "VR Support",
    "4K Resolution",
    "Offline Mode",
    "Voice Chat",
    "Custom Controls",
  ];

  const inputStyle =
    "w-full rounded-xl border border-[#DDD2F0] bg-white/85 px-4 py-3.5 text-sm font-medium text-[#30204F] outline-none transition-all duration-300 placeholder:text-[#A49AB4] hover:border-[#A879E8] hover:bg-white focus:border-[#9348DC] focus:bg-white focus:shadow-[0_0_0_4px_rgba(147,72,220,0.10)]";

  const getInputStyle = (field: string, extraClass = "") =>
    `${inputStyle} ${extraClass} ${errorMsg[field]
      ? "!border-red-500 hover:!border-red-500 focus:!border-red-500 focus:!shadow-[0_0_0_4px_rgba(239,68,68,0.10)]"
      : ""
    }`;

  const labelStyle =
    "mb-2 block text-[13px] font-bold tracking-wide text-[#33234F]";

  const errorStyle =
    "mt-1.5 block text-xs font-medium text-red-500";

  return (
    <div className="relative min-h-full overflow-hidden bg-[#F6F5FA] px-4 py-7 sm:px-6 lg:px-8">

      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-[#C7A2FF]/20 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-20 left-10 h-72 w-72 rounded-full bg-[#A77BE8]/15 blur-[100px]" />

      <div className="relative mb-7 flex flex-wrap items-center justify-between gap-5 animate-[fadeIn_0.7s_ease-out]">

        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-[#B34DF1] to-[#7131C9] text-white shadow-[0_8px_25px_rgba(139,70,220,0.30)] transition-all duration-500 hover:-translate-y-1 hover:rotate-6 hover:scale-110 hover:shadow-[0_12px_35px_rgba(139,70,220,0.45)]">
            <Plus size={29} strokeWidth={2.5} />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#28164E] sm:text-3xl">
              Update <span className="text-[#963FE0]">Game</span>
            </h1>
            <p className="mt-1 text-sm font-medium text-[#81758F]">
              Fill in the details to update game to your collection.
            </p>
          </div>
        </div>

        <button
          type="button"
          className="group flex items-center gap-2 rounded-full border border-[#E4D8F5] bg-white/80 px-5 py-3 text-xs font-bold text-[#7040A9] shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#A879E8] hover:bg-[#F4EBFF] hover:shadow-lg"
        >
          <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
          Back to Games
        </button>
      </div>

      <div className="group relative overflow-hidden rounded-[26px] border border-white bg-white/75 p-4 shadow-[0_15px_50px_rgba(112,73,168,0.10)] backdrop-blur-2xl transition-all duration-500 hover:shadow-[0_20px_60px_rgba(112,73,168,0.15)] sm:p-6 lg:p-7">

        <div className="pointer-events-none absolute -right-24 -top-32 h-72 w-72 rounded-full bg-[#C69AFF]/15 blur-[90px]" />

        <div className="relative mb-7 flex items-center justify-between overflow-hidden rounded-2xl border border-white/70 bg-linear-to-r from-[#EBD9FF] via-[#D7B9FF] to-[#A875EB] px-5 py-5 shadow-inner sm:px-7">

          <div className="absolute inset-0 -translate-x-full skew-x-[-20deg] bg-linear-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

          <div className="relative z-10 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/40 bg-linear-to-br from-[#963FE0] to-[#55239D] text-white shadow-lg transition-all duration-500 hover:rotate-12 hover:scale-110">
              <Gamepad2 size={30} />
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-[#32145F] sm:text-2xl">
                Game Information
              </h2>
              <p className="mt-1 text-[10px] font-bold tracking-[2px] text-[#65418D] sm:text-xs">
                UPDATE GAME TO YOUR COLLECTION
              </p>
            </div>
          </div>

          <div className="relative hidden h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-white/20 text-[#6331A6] sm:flex">
            <Gamepad2
              size={48}
              strokeWidth={1.5}
              className="animate-[float_4s_ease-in-out_infinite]"
            />
            <Sparkles size={16} className="absolute right-0 top-0 animate-pulse text-white" />
          </div>
        </div>

        <form className="relative" onSubmit={updateGame}>

          <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">

            {/* Game Title */}
            <div className="group/field">
              <label className={labelStyle}>
                Game Title <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Type className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9250D0] transition-transform duration-300 group-hover/field:scale-110" size={19} />

                <input
                  type="text"
                  name="game_title"
                  value={games.game_title}
                  onChange={setOnChange}
                  placeholder="Enter game title..."
                  className={getInputStyle("game_title", "pl-12")}
                />
              </div>

              {errorMsg.game_title && (
                <span className={errorStyle}>
                  {errorMsg.game_title}
                </span>
              )}
            </div>

            {/* Category */}
            <div className="group/field">
              <label className={labelStyle}>
                Category <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Layers3 className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9250D0]" size={19} />

                <select
                  name="game_category"
                  onChange={setOnChange}
                  value={games.game_category}
                  className={getInputStyle("game_category", "appearance-none pl-12 pr-11")}
                >
                  <option value="">Select category...</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>

                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#9250D0]" size={18} />
              </div>

              {errorMsg.game_category && (
                <span className={errorStyle}>
                  {errorMsg.game_category}
                </span>
              )}
            </div>

            {/* Price */}
            <div className="group/field">
              <label className={labelStyle}>
                Price (₹) <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9250D0]" size={19} />

                <input
                  type="number"
                  name="game_price"
                  value={games.game_price}
                  onChange={setOnChange}
                  min="0"
                  placeholder="Enter game price..."
                  className={getInputStyle("game_price", "pl-12")}
                />
              </div>

              {errorMsg.game_price && (
                <span className={errorStyle}>
                  {errorMsg.game_price}
                </span>
              )}
            </div>

            {/* Release Date */}
            <div className="group/field">
              <label className={labelStyle}>
                Release Date <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9250D0]" size={19} />

                <input
                  type="date"
                  name="game_date"
                  value={games.game_date}
                  onChange={setOnChange}
                  className={getInputStyle("game_date", "pl-12")}
                />
              </div>

              {errorMsg.game_date && (
                <span className={errorStyle}>
                  {errorMsg.game_date}
                </span>
              )}
            </div>

            {/* Platform */}
            <div className="group/field">
              <label className={labelStyle}>
                Platform <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Monitor className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9250D0]" size={19} />

                <select
                  name="game_plateform"
                  onChange={setOnChange}
                  value={games.game_plateform}
                  className={getInputStyle("game_plateform", "appearance-none pl-12 pr-11")}
                >
                  <option value="">Select platform...</option>
                  {platforms.map((platform) => (
                    <option key={platform} value={platform}>
                      {platform}
                    </option>
                  ))}
                </select>

                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#9250D0]" size={18} />
              </div>

              {errorMsg.game_plateform && (
                <span className={errorStyle}>
                  {errorMsg.game_plateform}
                </span>
              )}
            </div>

            {/* Game Type */}
            <div>
              <label className={labelStyle}>
                Game Type <span className="text-red-500">*</span>
              </label>

              <div className="flex min-h-1♦.25 flex-wrap items-center gap-4 bg-transparent py-2">

                {gameTypes.map((type) => (
                  <label
                    key={type}
                    className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-semibold transition-all duration-300 hover:bg-[#F4EBFF] ${errorMsg.game_type
                      ? "border-red-400 bg-red-50/40"
                      : "border-[#DDD2F0] bg-white/85 hover:border-[#A879E8]"
                      }`}
                  >
                    <input
                      type="radio"
                      name="game_type"
                      onChange={setOnChange}
                      checked={games.game_type === type}
                      value={type}
                      className="h-4 w-4 accent-[#963FE5]"
                    />
                    {type}
                  </label>
                ))}

              </div>

              {errorMsg.game_type && (
                <span className={errorStyle}>
                  {errorMsg.game_type}
                </span>
              )}

            </div>
          </div>

          {/* Game Features */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <label className="text-[13px] font-bold tracking-wide text-[#33234F]">
                Game Features <span className="text-red-500">*</span>
              </label>

              <span className="rounded-full bg-[#F0E5FF] px-3 py-1 text-[10px] font-bold text-[#8240C6]">
                12 FEATURES
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 bg-transparent sm:grid-cols-3 lg:grid-cols-4">

              {gameFeatures.map((feature) => (
                <label
                  key={feature}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-3 text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F4EBFF] sm:text-sm ${errorMsg.game_features
                    ? "border-red-400 bg-red-50/40 text-[#49366D]"
                    : "border-[#DDD2F0] bg-white/85 text-[#49366D] hover:border-[#A879E8]"
                    }`}
                >
                  <input
                    type="checkbox"
                    name="game_features"
                    onChange={setOnChange}
                    checked={games.game_features.includes(feature)}
                    value={feature}
                    className="h-4 w-4 cursor-pointer accent-[#913DE0]"
                  />

                  <span>{feature}</span>
                </label>
              ))}

            </div>

            {errorMsg.game_features && (
              <span className={errorStyle}>
                {errorMsg.game_features}
              </span>
            )}

          </div>

          {/* Game Image URL */}
          <div className="mt-6">
            <label className={labelStyle}>
              Game Image URL <span className="text-red-500">*</span>
            </label>

            <div
              className={`grid grid-cols-1 items-center gap-4 rounded-2xl border bg-white/85 p-4 transition-all duration-300 sm:grid-cols-[minmax(0,1fr)_150px] ${errorMsg.game_image
                ? "border-red-500"
                : "border-[#DDD2F0] hover:border-[#A879E8] hover:shadow-[0_8px_25px_rgba(146,80,232,0.08)]"
                }`}
            >
              <div className="min-w-0">
                <div className="relative">
                  <Link className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9250D0]" size={19} />

                  <input
                    type="text"
                    name="game_image"
                    onChange={setOnChange}
                    value={games.game_image}
                    placeholder="Paste your game image URL here..."
                    className={getInputStyle("game_image", "pl-12")}
                  />
                </div>

                {errorMsg.game_image && (
                  <span className={errorStyle}>
                    {errorMsg.game_image}
                  </span>
                )}

                <p className="mt-2 pl-1 text-[11px] font-medium text-[#9185A4]">
                  <ShieldCheck size={12} className="mr-1 inline text-[#9250D0]" />
                  Use a valid JPG, PNG or WEBP image URL.
                </p>
              </div>


              <div className="group/preview relative mx-auto flex h-40 w-40 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#D8C1F7] bg-linear-to-br from-[#EBD9FF] via-[#D9C4FA] to-[#A77BE8] shadow-inner transition-all duration-500 hover:scale-[1.03] hover:shadow-[0_8px_25px_rgba(133,75,200,0.20)] sm:mx-0">

                {/* Default Placeholder */}
                <Gamepad2
                  size={59}
                  className="text-[#7138B7] drop-shadow-lg transition-all duration-500 group-hover/preview:scale-110 group-hover/preview:rotate-[-8deg]"
                />

                {/* Actual Game Image */}
                {games.game_image.trim() && (
                  <img
                    src={games.game_image}
                    alt="Game Preview"
                    className="absolute inset-0 h-full w-full object-cover transition-all duration-20 group-hover/preview:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                )}

                {/* Image Preview Label */}
                <span className="absolute bottom-2 left-2 z-10 rounded-md bg-white/75 px-2 py-1 text-[9px] font-bold tracking-wide text-[#553087] backdrop-blur-md">
                  IMAGE PREVIEW
                </span>

                <div className="absolute bottom-2 right-2 z-10 rounded-md bg-white/75 p-1.5 text-[#7439B9] backdrop-blur-md">
                  <ImageIcon size={14} />
                </div>

              </div>

            </div>
          </div>

          {/* Description */}
          <div className="mt-6">
            <label className={labelStyle}>
              Description <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <PencilLine className="absolute left-4 top-4 text-[#9250D0]" size={19} />

              <textarea
                name="game_description"
                onChange={setOnChange}
                value={games.game_description}
                rows={5}
                maxLength={300}
                placeholder="Write a short description about the game..."
                className={getInputStyle("game_description", "resize-none pl-12")}
              />

              <span className="pointer-events-none absolute bottom-4 right-4 text-[11px] font-bold text-[#9279B4]">
                0 / 300
              </span>
            </div>

            {errorMsg.game_description && (
              <span className={errorStyle}>
                {errorMsg.game_description}
              </span>
            )}
          </div>

          {/* Form Buttons */}
          <div className="mt-7 flex flex-col-reverse justify-between gap-4 border-t border-[#E5D9F3] pt-6 sm:flex-row">

            <button
              type="reset"
              className="group/reset flex items-center justify-center gap-2 rounded-full border border-[#D8C5F0] bg-white/90 px-8 py-3.5 text-sm font-bold text-[#6335A0] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#A66BE6] hover:bg-[#F1E6FF] hover:shadow-[0_8px_22px_rgba(139,70,220,0.15)] active:scale-95"
            >
              <RotateCcw
                size={17}
                className="transition-transform duration-500 group-hover/reset:-rotate-180"
              />
              Reset
            </button>

            <button
              type="submit"
              className="group/submit relative flex items-center justify-center gap-3 overflow-hidden rounded-full bg-linear-to-r from-[#B04BF1] via-[#9239DF] to-[#7024C5] px-9 py-3.5 text-sm font-bold text-white shadow-[0_8px_25px_rgba(137,55,210,0.30)] transition-all duration-500 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_14px_35px_rgba(137,55,210,0.40)] active:scale-95"
            >
              <span className="absolute inset-0 -translate-x-full skew-x-[-20deg] bg-linear-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover/submit:translate-x-full" />

              <Plus
                size={20}
                className="relative transition-transform duration-300 group-hover/submit:rotate-90"
              />

              <span className="relative">Update Game</span>
            </button>
          </div>
        </form>
      </div>

      {/* Success Toast */}

      {showToast && (
        <div className="fixed right-5 top-5 z-9999 w-[calc(100%-40px)] max-w-92.5 animate-[slideIn_0.5s_ease-out] sm:right-7 sm:top-7">

          <div className="group relative overflow-hidden rounded-2xl border border-white/70 bg-white/75 p-4 shadow-[0_15px_50px_rgba(112,73,168,0.22)] backdrop-blur-2xl">

            {/* Glass Background Glow */}
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#B987F5]/25 blur-[45px]" />

            {/* Moving Glass Reflection */}
            <div className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-linear-to-r from-transparent via-white/50 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

            <div className="relative flex items-center gap-3">

              {/* Success Icon */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/50 bg-linear-to-br from-[#D9B9FF] to-[#9250D0] text-white shadow-[0_5px_18px_rgba(146,80,208,0.30)]">
                <CheckCircle2 size={25} strokeWidth={2.2} />
              </div>

              {/* Toast Content */}
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-extrabold text-[#32145F]">
                  Game Updated Successfully!
                </h3>

                <p className="mt-1 text-xs font-medium text-[#81718F]">
                  Your game is now update in your collection.
                </p>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setShowToast(false)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#8B78A5] transition-all duration-300 hover:rotate-90 hover:bg-[#F0E5FF] hover:text-[#7131C9]"
              >
                <X size={17} />
              </button>

            </div>

            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 h-0.75 w-full bg-[#EADCF9]">
              <div className="h-full origin-left animate-[toastProgress_2s_linear_forwards] rounded-full bg-linear-to-r from-[#B04BF1] to-[#7024C5]" />
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
