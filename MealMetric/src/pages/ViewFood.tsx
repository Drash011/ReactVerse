import { useState } from "react";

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

export default function ViewFood() {
  const [searchTerm, setSearchTerm] = useState("");
  const [foodData, setFoodData] = useState<FoodItem[]>(() => {
    const savedFoodItems = localStorage.getItem("foodItems");

    if (savedFoodItems) {
      return JSON.parse(savedFoodItems);
    } else {
      return [];
    }
  });

  const filteredFoodData = foodData.filter((food) => {
    const searchLower = searchTerm.toLowerCase();

    return (
      food.food_name?.toLowerCase().includes(searchLower) ||
      food.food_category?.toLowerCase().includes(searchLower) ||
      food.food_cuisine?.toLowerCase().includes(searchLower) ||
      food.food_tags?.some((tag) => tag.toLowerCase().includes(searchLower))
    );
  });

  const getDietBadgeStyle = (diet: string) => {
    switch (diet.toLowerCase()) {
      case "vegetarian":
        return "bg-green-100 text-green-800 border-green-300 shadow-[0_2px_10px_-3px_rgba(22,163,74,0.3)]";
      case "vegan":
        return "bg-emerald-100 text-emerald-800 border-emerald-300 shadow-[0_2px_10px_-3px_rgba(16,185,129,0.3)]";
      case "non-vegetarian":
        return "bg-red-100 text-red-800 border-red-300 shadow-[0_2px_10px_-3px_rgba(220,38,38,0.3)]";
      case "gluten-free":
        return "bg-amber-100 text-amber-800 border-amber-300 shadow-[0_2px_10px_-3px_rgba(245,158,11,0.3)]";
      case "eggetarian":
        return "bg-yellow-100 text-yellow-800 border-yellow-300 shadow-[0_2px_10px_-3px_rgba(202,138,4,0.3)]";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const ExportFoodData = () => {
    if (foodData.length === 0) {
      alert("There are no food items to export.");
      return;
    }

    const headings = [
      "Food Name",
      "Category",
      "Cuisine",
      "Price",
      "Description",
      "Image",
      "Diet",
      "Tags",
    ];

    const rows = foodData.map((food) => [
      food.food_name,
      food.food_category,
      food.food_cuisine,
      food.food_price,
      food.food_description,
      food.food_image,
      food.food_diet,
      (food.food_tags || []).join(", "),
    ]);

    const csvContent = [headings, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");

    const file = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "mealnest-food-items.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-7xl pb-12 px-4 sm:px-6 lg:px-8">
      {/* Background Gradient */}
      <div
        className="absolute inset-x-0 top-0 -z-10 transform-gpu overflow-hidden blur-3xl"
        aria-hidden="true"
      >
        <div
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#f97316] opacity-10 sm:left-[calc(50%-30rem)] sm:w-288.75"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>

      {/* Page Header */}
      <div className="mb-8 flex flex-col items-start justify-between gap-6 border-b border-gray-200/80 pb-6 pt-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Food Database
          </h1>
          <p className="mt-2 text-base text-gray-500">
            View, manage, and organize all the food items you've added.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          {/* Search Bar */}
          <div className="group relative w-full sm:w-80">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
              <svg
                className="h-4 w-4 text-gray-400 transition-colors group-focus-within:text-orange-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            <input
              type="text"
              placeholder="Search food, category, tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white/80 py-2.5 pl-10 pr-10 text-sm text-gray-900 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] backdrop-blur-sm transition-all placeholder:text-gray-400 focus:border-orange-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/15"
            />

            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 transition-colors hover:text-orange-500"
                type="button"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>

          <button
            onClick={ExportFoodData}
            type="button"
            className="group relative shrink-0 overflow-hidden rounded-xl bg-gray-900 px-6 py-2.5 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-gray-200"
          >
            <span className="relative z-10 flex items-center gap-2">
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Export Data
            </span>
            <div className="absolute inset-0 h-full w-full bg-linear-to-r from-orange-500 to-amber-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </button>
        </div>
      </div>

      {/* Food Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-xl shadow-gray-200/40 backdrop-blur-sm">
        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left">
            <thead className="border-b border-gray-200/80 bg-gray-50/80 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-6 py-4 font-semibold">Food Item</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Cuisine</th>
                <th className="px-6 py-4 font-semibold">Diet</th>
                <th className="px-6 py-4 font-semibold">Tags</th>
                <th className="px-6 py-4 text-right font-semibold">Price</th>
                <th className="px-6 py-4 text-center font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredFoodData.length > 0 ? (
                filteredFoodData.map((food) => (
                  <tr
                    key={food.id}
                    className="group relative cursor-default transition-all duration-300 hover:bg-linear-to-r hover:from-orange-50/50 hover:to-transparent hover:shadow-[inset_4px_0_0_0_#f97316]"
                  >
                    {/* Food Name & Image */}
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-gray-200/80 bg-gray-100 shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:border-orange-300 group-hover:shadow-md">
                          {food.food_image ? (
                            <img
                              src={food.food_image}
                              alt={food.food_name}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-xl">
                              🍽️
                            </div>
                          )}
                        </div>

                        <div className="min-w-0">
                          <div className="text-base font-bold text-gray-900 transition-colors duration-200 group-hover:text-orange-600">
                            {food.food_name}
                          </div>
                          <div className="mt-0.5 max-w-55 truncate text-xs text-gray-500">
                            {food.food_description}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <span className="inline-flex items-center rounded-lg border border-gray-200 bg-gray-50/50 px-2.5 py-1 text-xs font-semibold text-gray-600 transition-colors group-hover:border-orange-200 group-hover:bg-white group-hover:text-gray-800">
                        {food.food_category}
                      </span>
                    </td>

                    <td className="px-6 py-5 text-sm font-medium text-gray-500 transition-colors group-hover:text-gray-800">
                      {food.food_cuisine}
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold shadow-sm transition-transform group-hover:scale-105 ${getDietBadgeStyle(
                          food.food_diet,
                        )}`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                        {food.food_diet}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex max-w-45 flex-wrap gap-1.5">
                        {(food.food_tags || []).map((tag, index) => (
                          <span
                            key={`${food.id}-${tag}-${index}`}
                            className="inline-flex items-center rounded-md border border-gray-200 bg-white px-2 py-0.5 text-[11px] font-medium text-gray-500 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-300 hover:text-orange-600 hover:shadow-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="px-6 py-5 text-right">
                      <span className="text-base font-extrabold text-gray-900 transition-colors group-hover:text-orange-600">
                        ₹{Number(food.food_price || 0).toFixed(2)}
                      </span>
                    </td>

                    <td className="px-6 py-5 text-center">
                      <div className="flex items-center justify-center gap-2 opacity-70 transition-opacity group-hover:opacity-100">
                        <button
                          type="button"
                          title="Edit"
                          className="group/btn rounded-xl border border-gray-200 bg-white p-2 text-gray-500 transition-all duration-200 hover:-translate-y-1 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600 hover:shadow-lg hover:shadow-orange-500/20 active:scale-95"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="h-4 w-4 transition-transform group-hover/btn:rotate-12"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125"
                            />
                          </svg>
                        </button>

                        <button
                          type="button"
                          title="Delete"
                          className="group/btn rounded-xl border border-gray-200 bg-white p-2 text-gray-500 transition-all duration-200 hover:-translate-y-1 hover:border-red-300 hover:bg-red-50 hover:text-red-600 hover:shadow-lg hover:shadow-red-500/20 active:scale-95"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="h-4 w-4 transition-transform group-hover/btn:scale-110"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                            />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-24 text-center">
                    <div className="flex animate-fade-in-up flex-col items-center justify-center">
                      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-orange-50 text-orange-500 shadow-inner">
                        <svg
                          className="h-10 w-10"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                          />
                        </svg>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {searchTerm ? "No foods found" : "No food items yet"}
                      </h3>
                      <p className="mt-1 max-w-sm text-sm text-gray-500">
                        {searchTerm
                          ? `We couldn't find anything matching "${searchTerm}". Try adjusting your search terms.`
                          : "Your added food items will appear here. Start by adding your first food item."}
                      </p>
                      {searchTerm && (
                        <button
                          type="button"
                          onClick={() => setSearchTerm("")}
                          className="mt-6 rounded-xl bg-gray-900 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-gray-800 hover:shadow-lg active:scale-95"
                        >
                          Clear Search
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="flex items-center justify-between border-t border-gray-200/80 bg-gray-50/50 px-6 py-4 backdrop-blur-sm">
          <span className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-900">
              {filteredFoodData.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-900">
              {foodData.length}
            </span>{" "}
            food items
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-500 shadow-sm transition-all hover:bg-gray-50 hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-50"
              disabled
            >
              Previous
            </button>
            <button
              type="button"
              className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-500 shadow-sm transition-all hover:bg-gray-50 hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-50"
              disabled
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
