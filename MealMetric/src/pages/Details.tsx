import { useState } from "react";
import { useNavigate, useParams } from "react-router";

type FoodItem = {
  id: number;
  food_name: string;
  food_category: string;
  food_cuisine: string;
  food_price: string | number;
  food_description: string;
  food_image: string;
  food_diet: string;
  food_tags: string[];
};

export default function FoodDetails() {
  const { foodId } = useParams<{ foodId: string }>();
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);

  const [food] = useState<FoodItem | null>(() => {
    try {
      const savedFoodItems = localStorage.getItem("foodItems");
      const foodData: FoodItem[] = savedFoodItems
        ? JSON.parse(savedFoodItems)
        : [];

      return foodData.find((item) => item.id === Number(foodId)) || null;
    } catch (error) {
      console.error("Unable to load food details:", error);
      return null;
    }
  });

  const getDietBadgeStyle = (diet: string) => {
    switch (diet?.toLowerCase()) {
      case "vegetarian":
        return "border-emerald-200 bg-emerald-50 text-emerald-700";
      case "vegan":
        return "border-green-200 bg-green-50 text-green-700";
      case "non-vegetarian":
        return "border-rose-200 bg-rose-50 text-rose-700";
      case "gluten-free":
        return "border-amber-200 bg-amber-50 text-amber-700";
      case "dairy-free":
        return "border-sky-200 bg-sky-50 text-sky-700";
      case "eggetarian":
        return "border-yellow-200 bg-yellow-50 text-yellow-700";
      default:
        return "border-slate-200 bg-slate-50 text-slate-700";
    }
  };

  if (!food) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#F3F6FB] px-4 py-12">
        <div className="w-full max-w-md rounded-4xl border border-white bg-white p-10 text-center shadow-[0_30px_90px_-45px_rgba(23,43,77,0.4)]">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[1.7rem] bg-[#EAF1F8] text-4xl">🍽️</div>
          <p className="mt-7 text-[10px] font-black uppercase tracking-[0.28em] text-[#6B8DB2]">MEALNEST / MENU</p>
          <h1 className="mt-3 text-2xl font-black tracking-tight text-[#172B4D]">Dish not found</h1>
          <p className="mt-3 text-sm leading-7 text-[#718198]">This dish may have been removed or the link may no longer be available.</p>
          <button type="button" onClick={() => navigate("/")} className="mt-7 rounded-xl bg-[#172B4D] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#172B4D]/20 transition hover:-translate-y-0.5 hover:bg-[#24466D]">
            Return to menu
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#F3F6FB] px-4 pb-16 pt-7 sm:px-6 sm:pt-10 lg:px-10">
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-170 overflow-hidden">
        <div className="absolute -left-40 -top-48 h-145 w-145 rounded-full bg-[#C7D9EB]/55 blur-[110px]" />
        <div className="absolute -right-32 top-8 h-125 w-125 rounded-full bg-[#DDE8F4] blur-[110px]" />
        <div className="absolute inset-x-0 top-0 h-64 bg-linear-to-b from-white/60 to-transparent" />
      </div>

      <div className="mx-auto max-w-295">
        {/* Top navigation */}
        <div className="mb-7 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="group inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-4 py-2.5 text-xs font-bold text-[#315477] shadow-[0_8px_25px_-17px_rgba(23,43,77,0.4)] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-lg"
          >
            <span className="text-base transition-transform group-hover:-translate-x-1">←</span>
            Back to menu
          </button>
          <div className="hidden items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#8A9AAF] sm:flex">
            <span>MealNest</span>
            <span className="text-[#B9C9D9]">/</span>
            <span className="text-[#315C8A]">Dish details</span>
          </div>
        </div>

        {/* Editorial title */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-0.5 w-7 rounded-full bg-[#6F91B5]" />
              <p className="text-[10px] font-black uppercase tracking-[0.28em] text-[#6485A8]">The MealNest collection</p>
            </div>
            <h1 className="max-w-3xl text-[2rem] font-black leading-[1.04] tracking-[-0.045em] text-[#172B4D] sm:text-4xl lg:text-[3.35rem]">
              A closer look at <span className="text-[#6688AC]">good food.</span>
            </h1>
          </div>
          <p className="max-w-xs text-xs leading-6 text-[#8291A5] sm:text-right">
            Every dish has its own story. Explore the details, flavours and little things that make it special.
          </p>
        </div>

        {/* Main feature card */}
        <section className="relative overflow-hidden rounded-xl border border-white/90 bg-white shadow-[0_35px_100px_-48px_rgba(23,43,77,0.42)] ring-1 ring-[#DCE5EF]/80">
          <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
            {/* Image stage */}
            <div className="relative min-h-90 overflow-hidden bg-[#DCE8F4] sm:min-h-130 lg:min-h-172.5">
              {food.food_image && !imageError ? (
                <img
                  src={food.food_image}
                  alt={food.food_name}
                  onError={() => setImageError(true)}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1400 hover:scale-[1.04]"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-[#EAF1F8] via-[#DCE8F4] to-[#B8CDE2]">
                  <div className="text-center">
                    <div className="text-8xl">🍽️</div>
                    <p className="mt-4 text-[10px] font-black uppercase tracking-[0.25em] text-[#52708F]">Made to be enjoyed</p>
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-linear-to-t from-[#0C1D35]/70 via-[#0C1D35]/5 to-[#0C1D35]/10" />
              <div className="absolute inset-0 bg-linear-to-r from-[#10223D]/10 via-transparent to-transparent" />

              <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/25 bg-[#142B49]/35 px-4 py-2.5 text-[9px] font-black uppercase tracking-[0.22em] text-white shadow-xl backdrop-blur-xl">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D5E5F4] shadow-[0_0_10px_rgba(255,255,255,0.9)]" />
                Featured dish
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-9 lg:p-10">
                <p className="text-[9px] font-black uppercase tracking-[0.28em] text-white/70">From your food collection</p>
                <p className="mt-2 max-w-md text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl">
                  {food.food_name}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/25 bg-white/15 px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    {food.food_category || "Food item"}
                  </span>
                  <span className="rounded-full border border-white/25 bg-white/15 px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    {food.food_cuisine || "Cuisine"}
                  </span>
                </div>
              </div>

              {/* Floating price label */}
              <div className="absolute right-5 top-5 rounded-2xl border border-white/30 bg-white/90 px-4 py-3 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:right-7 sm:top-7">
                <p className="text-[8px] font-black uppercase tracking-[0.2em] text-[#8A9AAF]">Menu price</p>
                <p className="mt-0.5 text-xl font-black tracking-tight text-[#172B4D]">₹{Number(food.food_price || 0).toFixed(2)}</p>
              </div>
            </div>

            {/* Information panel */}
            <div className="relative flex flex-col justify-center px-6 py-8 sm:px-9 sm:py-10 lg:px-11 lg:py-12 xl:px-14">
              <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-[#EAF1F8] opacity-70 blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-2">
                  <span className="h-0.5 w-6 rounded-full bg-[#7395B8]" />
                  <p className="text-[9px] font-black uppercase tracking-[0.26em] text-[#6C8BAE]">Dish profile · 0{food.id}</p>
                </div>

                <h2 className="mt-5 wrap-break-words text-3xl font-black leading-[1.08] tracking-[-0.04em] text-[#172B4D] sm:text-4xl xl:text-[2.8rem]">
                  {food.food_name}
                </h2>
                <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#91A0B2]">
                  {food.food_cuisine || "Cuisine not specified"}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-2.5">
                  <span className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[10px] font-extrabold capitalize ${getDietBadgeStyle(food.food_diet)}`}>
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {food.food_diet || "Diet not specified"}
                  </span>
                  <span className="rounded-full border border-[#DCE7F3] bg-[#F5F8FC] px-3.5 py-2 text-[10px] font-bold text-[#6B829D]">
                    {food.food_category || "Uncategorized"}
                  </span>
                </div>

                <div className="mt-9 border-t border-[#E9EFF5] pt-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-[13px] bg-[#EAF1F8] text-sm text-[#41688F]">✦</span>
                    <div>
                      <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#315477]">The story behind the dish</h3>
                      <p className="mt-0.5 text-[10px] text-[#A0ADBC]">A little about this creation</p>
                    </div>
                  </div>
                  <p className="mt-4 whitespace-pre-wrap text-[13px] leading-[1.9] text-[#718198]">
                    {food.food_description || "A delicious dish in your collection. Add a description to tell its story."}
                  </p>
                </div>

                {food.food_tags?.length > 0 && (
                  <div className="mt-7 border-t border-[#E9EFF5] pt-7">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-[13px] bg-[#EAF1F8] text-sm text-[#41688F]">✧</span>
                      <div>
                        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#315477]">Flavour notes</h3>
                        <p className="mt-0.5 text-[10px] text-[#A0ADBC]">What makes it memorable</p>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {food.food_tags.map((tag, index) => (
                        <span
                          key={`${food.id}-${tag}-${index}`}
                          className="rounded-lg border border-[#DFE8F1] bg-[#F7F9FC] px-3 py-2 text-[10px] font-bold capitalize text-[#617A96] transition-all hover:-translate-y-0.5 hover:border-[#B8CDE2] hover:bg-[#EDF3F9]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-9 flex flex-col gap-3 border-t border-[#E9EFF5] pt-7 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => navigate(`/edit/${food.id}`)}
                    className="group inline-flex flex-1 items-center justify-center gap-3 rounded-xl bg-linear-to-r from-[#172B4D] via-[#24466D] to-[#527DAA] px-5 py-3.5 text-xs font-extrabold tracking-wide text-white shadow-[0_14px_28px_-13px_rgba(23,43,77,0.65)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_19px_34px_-13px_rgba(23,43,77,0.55)] active:translate-y-0"
                  >
                    Edit this dish
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/")}
                    className="inline-flex flex-1 items-center justify-center rounded-xl border border-[#DCE5EF] bg-white px-5 py-3.5 text-xs font-extrabold tracking-wide text-[#456789] transition-all duration-300 hover:-translate-y-1 hover:border-[#B8CDE2] hover:bg-[#F5F8FC] hover:shadow-md active:translate-y-0"
                  >
                    Back to menu
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quiet closing signature */}
        <div className="mt-7 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-[#C9D7E5]" />
          <p className="text-[9px] font-black uppercase tracking-[0.28em] text-[#91A2B6]">Good food. Better workdays.</p>
          <span className="h-px w-10 bg-[#C9D7E5]" />
        </div>
      </div>
    </main>
  );
}
