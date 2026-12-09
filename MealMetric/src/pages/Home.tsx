import { useState } from "react";
import { Link, useNavigate } from "react-router";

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

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const [foodData, setFoodData] = useState<FoodItem[]>(() => {
    try {
      const savedFoodItems = localStorage.getItem("foodItems");
      return savedFoodItems ? JSON.parse(savedFoodItems) : [];
    } catch (error) {
      console.error("Unable to load food items:", error);
      return [];
    }
  });

  const filteredFoodData = foodData.filter((food) => {
    const searchLower = searchTerm.toLowerCase().trim();

    return (
      food.food_name?.toLowerCase().includes(searchLower) ||
      food.food_category?.toLowerCase().includes(searchLower) ||
      food.food_cuisine?.toLowerCase().includes(searchLower) ||
      food.food_diet?.toLowerCase().includes(searchLower) ||
      food.food_tags?.some((tag) => tag.toLowerCase().includes(searchLower))
    );
  });

  const getDietBadgeStyle = (diet: string) => {
    switch (diet?.toLowerCase()) {
      case "vegetarian":
        return "border-green-200 bg-green-50 text-green-700";
      case "vegan":
        return "border-emerald-200 bg-emerald-50 text-emerald-700";
      case "non-vegetarian":
        return "border-red-200 bg-red-50 text-red-700";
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

  const DeleteFood = (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this food item?",
    );

    if (confirmDelete) {
      const updatedFoodData = foodData.filter((food) => food.id !== id);
      setFoodData(updatedFoodData);
      localStorage.setItem("foodItems", JSON.stringify(updatedFoodData));
    }
  };

  return (
    <main className="min-h-screen bg-[#F3F6FB] px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-7xl">
        {/* Hero */}
        <section className="relative mb-8 overflow-hidden rounded-4xl bg-linear-to-br from-[#172B4D] via-[#24466D] to-[#527DAA] px-6 py-9 text-white shadow-[0_24px_60px_-24px_rgba(23,43,77,0.55)] sm:px-9 sm:py-11 lg:px-12">
          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border-42 border-white/6" />
          <div className="pointer-events-none absolute -bottom-32 right-1/3 h-72 w-72 rounded-full bg-[#B8CDE2]/15 blur-3xl" />
          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#E2ECF6] backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B8CDE2]" />
                MEALNEST · YOUR FOOD COLLECTION
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Good food deserves
                <span className="block text-[#C8D9EA]">a beautiful showcase.</span>
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
                Explore your menu, discover every dish and keep your food
                collection beautifully organized in one place.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/add")}
                  className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#172B4D] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EAF1F8] hover:shadow-xl"
                >
                  <span className="text-lg leading-none">+</span>
                  Add a food item
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/view")}
                  className="rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  View inventory
                </button>
              </div>
            </div>

            <div className="grid w-full grid-cols-2 gap-3 sm:max-w-sm">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                <p className="text-xs font-medium text-blue-100">Total dishes</p>
                <p className="mt-2 text-3xl font-extrabold tabular-nums">{foodData.length}</p>
                <p className="mt-1 text-[11px] text-blue-100/75">In your collection</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                <p className="text-xs font-medium text-blue-100">Categories</p>
                <p className="mt-2 text-3xl font-extrabold tabular-nums">
                  {new Set(foodData.map((food) => food.food_category).filter(Boolean)).size}
                </p>
                <p className="mt-1 text-[11px] text-blue-100/75">Food categories</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section heading and search */}
        <section className="mb-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#527DAA]">
              Made for your menu
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#172B4D] sm:text-3xl">
              Explore your dishes
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              {filteredFoodData.length} {filteredFoodData.length === 1 ? "dish" : "dishes"} available
            </p>
          </div>

          <div className="group relative w-full sm:max-w-sm">
            <svg
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8294AA] transition-colors group-focus-within:text-[#24466D]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m21 21-4.35-4.35m1.85-5.15a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" />
            </svg>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search dishes, cuisine, category..."
              className="w-full rounded-2xl border border-[#D8E3EF] bg-white py-3.5 pl-11 pr-11 text-sm text-[#172B4D] shadow-[0_8px_25px_-18px_rgba(23,43,77,0.35)] outline-none transition-all placeholder:text-[#9AA9BA] focus:border-[#6F9BCB] focus:ring-4 focus:ring-[#24466D]/10"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#8294AA] transition-colors hover:bg-[#EAF1F8] hover:text-[#172B4D]"
              >
                ×
              </button>
            )}
          </div>
        </section>

        {/* Food cards */}
        {filteredFoodData.length > 0 ? (
          <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredFoodData.map((food) => (
              <article
                key={food.id}
                className="group overflow-hidden rounded-[1.6rem] border border-[#DCE5EF] bg-white shadow-[0_12px_35px_-24px_rgba(23,43,77,0.35)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B8CDE2] hover:shadow-[0_24px_50px_-24px_rgba(23,43,77,0.35)]"
              >
                <Link
                  to={`/details/${food.id}`}
                  aria-label={`View details for ${food.food_name}`}
                  className="block focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#6F9BCB]"
                >
                  <div className="relative aspect-16/10 overflow-hidden bg-[#EAF1F8]">
                    {food.food_image ? (
                      <img
                        src={food.food_image}
                        alt={food.food_name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-5xl">🍽️</div>
                    )}
                    <div className="absolute inset-0 bg-linear-to-t from-[#10223D]/55 via-transparent to-black/5" />
                    <span className="absolute left-4 top-4 rounded-full border border-white/40 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#24466D] shadow-sm backdrop-blur">
                      {food.food_category || "Food item"}
                    </span>
                    <span className="absolute bottom-4 right-4 rounded-xl border border-white/30 bg-[#172B4D]/85 px-3.5 py-2 text-sm font-extrabold text-white shadow-lg backdrop-blur">
                      ₹{Number(food.food_price || 0).toFixed(2)}
                    </span>
                  </div>

                  <div className="p-5 pb-0 sm:p-6 sm:pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate text-lg font-extrabold tracking-tight text-[#172B4D] transition-colors group-hover:text-[#315C8A]">
                          {food.food_name}
                        </h3>
                        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#8294AA]">
                          {food.food_cuisine || "Cuisine not specified"}
                        </p>
                      </div>
                      <span className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-bold capitalize ${getDietBadgeStyle(food.food_diet)}`}>
                        {food.food_diet || "Not specified"}
                      </span>
                    </div>

                    <p className="mt-4 min-h-12 text-sm leading-6 text-[#64748B]">
                      {food.food_description || "A delicious addition to your food collection."}
                    </p>

                    {food.food_tags?.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {food.food_tags.slice(0, 4).map((tag, index) => (
                          <span
                            key={`${food.id}-${tag}-${index}`}
                            className="rounded-lg border border-[#DCE7F3] bg-[#F3F7FC] px-2.5 py-1 text-[10px] font-semibold text-[#52708F]"
                          >
                            {tag}
                          </span>
                        ))}
                        {food.food_tags.length > 4 && (
                          <span className="rounded-lg bg-[#EAF1F8] px-2.5 py-1 text-[10px] font-bold text-[#315C8A]">
                            +{food.food_tags.length - 4}
                          </span>
                        )}
                      </div>
                    )}
                    <div className="mt-4 flex items-center justify-between border-t border-[#EAF0F6] py-4 text-xs font-bold text-[#315C8A]">
                      <span>View dish details</span>
                      <span className="text-base transition-transform group-hover:translate-x-1">→</span>
                    </div>
                  </div>
                </Link>

                <div className="flex items-center justify-between px-5 pb-5 sm:px-6 sm:pb-6">
                    <button
                      type="button"
                      onClick={() => navigate(`/edit/${food.id}`)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#EAF1F8] px-4 py-2.5 text-xs font-bold text-[#24466D] transition-all hover:bg-[#DCE8F4] active:scale-95"
                    >
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.862 4.487Z" />
                      </svg>
                      Edit item
                    </button>
                    <button
                      type="button"
                      onClick={() => DeleteFood(food.id)}
                      className="inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold text-[#9A6470] transition-all hover:bg-red-50 hover:text-red-700 active:scale-95"
                    >
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 7h12m-10 0 .7 13h6.6L16 7M9 7V4h6v3" />
                      </svg>
                      Delete
                    </button>
                  </div>
              </article>
            ))}
          </section>
        ) : (
          <section className="rounded-[1.8rem] border border-dashed border-[#B8CDE2] bg-white/80 px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#EAF1F8] text-4xl shadow-inner">
              {searchTerm ? "⌕" : "🍽️"}
            </div>
            <h3 className="mt-5 text-xl font-extrabold text-[#172B4D]">
              {searchTerm ? "No matching dishes" : "Your menu is waiting"}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#64748B]">
              {searchTerm
                ? `We couldn't find a dish matching "${searchTerm}". Try another search.`
                : "Add your first food item and it will appear here as a beautiful menu card."}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {searchTerm ? (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="rounded-xl border border-[#D8E3EF] bg-white px-5 py-3 text-sm font-semibold text-[#315C8A] transition-colors hover:bg-[#F3F7FC]"
                >
                  Clear search
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigate("/add")}
                  className="rounded-xl bg-linear-to-r from-[#24466D] to-[#527DAA] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#24466D]/20 transition-all hover:-translate-y-0.5"
                >
                  + Add your first dish
                </button>
              )}
            </div>
          </section>
        )}

        <footer className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#DCE5EF] py-5 text-xs text-[#8294AA] sm:flex-row">
          <p>MEALNEST · GOOD FOOD. BETTER WORKDAYS.</p>
          <p>Showing {filteredFoodData.length} of {foodData.length} menu items</p>
        </footer>
      </div>
    </main>
  );
}
