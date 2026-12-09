import { useState } from "react";

export default function AddFood() {
  const [previewError, setPreviewError] = useState(false);

  const foodCategories = [
    { value: "main-course", label: "Main Course" },
    { value: "appetizer", label: "Appetizer / Starter" },
    { value: "dessert", label: "Dessert" },
    { value: "beverage", label: "Beverage / Drink" },
    { value: "breakfast", label: "Breakfast" },
    { value: "salad", label: "Salad" },
    { value: "soup", label: "Soup" },
    { value: "side-dish", label: "Side Dish" },
    { value: "snack", label: "Snack" },
    { value: "bakery", label: "Bakery / Bread" },
  ];

  const cuisineTypes = [
    { value: "italian", label: "Italian" },
    { value: "mexican", label: "Mexican" },
    { value: "indian", label: "Indian" },
    { value: "chinese", label: "Chinese" },
    { value: "japanese", label: "Japanese" },
    { value: "american", label: "American" },
    { value: "french", label: "French" },
    { value: "mediterranean", label: "Mediterranean" },
    { value: "thai", label: "Thai" },
    { value: "greek", label: "Greek" },
  ];

  const dietOptions = [
    { value: "vegetarian", label: "Vegetarian" },
    { value: "non-vegetarian", label: "Non-Vegetarian" },
    { value: "vegan", label: "Vegan" },
    { value: "gluten-free", label: "Gluten-Free" },
    { value: "dairy-free", label: "Dairy-Free" },
  ];

  const foodTags = [
    { value: "spicy", label: "Spicy" },
    { value: "sweet", label: "Sweet" },
    { value: "savory", label: "Savory" },
    { value: "best seller", label: "Best Seller" },
    { value: "bitter", label: "Bitter" },
    { value: "salty", label: "Salty" },
    { value: "crispy", label: "Crispy" },
    { value: "creamy", label: "Creamy" },
    { value: "crunchy", label: "Crunchy" },
    { value: "Cheese", label: "Cheese" },
    { value: "tender", label: "Tender" },
    { value: "juicy", label: "Juicy" },
    { value: "smoky", label: "Smoky" },
    { value: "chocolate", label: "Chocolate" },
    { value: "new", label: "New" },
    { value: "popular", label: "Popular" },
  ];

  interface foodItemsDataType {
    id: number;
    food_name: string;
    food_category: string;
    food_cuisine: string;
    food_price: string;
    food_description: string;
    food_image: string;
    food_diet: string;
    food_tags: string[];
  }

  interface FoodErrors {
    food_name?: string;
    food_category?: string;
    food_cuisine?: string;
    food_price?: string;
    food_description?: string;
    food_image?: string;
    food_diet?: string;
    food_tags?: string;
  }

  const [allFoodData, setAllFoodData] = useState({
    food_name: "",
    food_category: "",
    food_cuisine: "",
    food_price: "",
    food_description: "",
    food_image: "",
    food_diet: "",
    food_tags: [] as string[],
  });

  const [errors, setErros] = useState<FoodErrors>({});

  const AllFoodDetails = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    if (name !== "food_tags") {
      setAllFoodData({ ...allFoodData, [name]: value });
      setErros({ ...errors, [name]: undefined });
    } else {
      const updatedTags = allFoodData.food_tags.includes(value)
        ? allFoodData.food_tags.filter((tag) => tag !== value)
        : [...allFoodData.food_tags, value];

      setAllFoodData({ ...allFoodData, food_tags: updatedTags });
      setErros({
        ...errors,
        food_tags: updatedTags.length === 0 ? errors.food_tags : undefined,
      });
    }
  };

  const validationError: {
    name: Exclude<keyof FoodErrors, "food_tags">;
    message: string;
  }[] = [
    { name: "food_name", message: "Food name is required" },
    { name: "food_category", message: "Category is required" },
    { name: "food_cuisine", message: "Cuisine is required" },
    { name: "food_price", message: "Price is required" },
    { name: "food_description", message: "Description is required" },
    { name: "food_image", message: "Image is required" },
    { name: "food_diet", message: "Diet is required" },
  ];

  const validateForm = () => {
    const errors: FoodErrors = {};

    validationError.forEach((field) => {
      if (!allFoodData[field.name].trim()) {
        errors[field.name] = field.message;
      }
    });

    if (allFoodData.food_tags.length === 0) {
      errors.food_tags = "Please select at least one food tag";
    }

    return errors;
  };

  const SubmitFoodForm = (e) => {
    e.preventDefault();

    const formErrors = validateForm();
    setErros(formErrors);

    if (Object.keys(formErrors).length > 0) return;

    const foodItem: foodItemsDataType = {
      id: Math.floor(10000 + Math.random() * 90000),
      food_name: allFoodData.food_name,
      food_category: allFoodData.food_category,
      food_cuisine: allFoodData.food_cuisine,
      food_price: allFoodData.food_price,
      food_description: allFoodData.food_description,
      food_image: allFoodData.food_image,
      food_diet: allFoodData.food_diet,
      food_tags: allFoodData.food_tags,
    };

    try {
      const savedFoodItems = JSON.parse(localStorage.getItem("foodItems") || "[]");
      const updatedFoodItems = Array.isArray(savedFoodItems)
        ? savedFoodItems
        : [];

      updatedFoodItems.push(foodItem);
      localStorage.setItem("foodItems", JSON.stringify(updatedFoodItems));

      console.log("Food saved successfully:", foodItem);

      setAllFoodData({
        food_name: "",
        food_category: "",
        food_cuisine: "",
        food_price: "",
        food_description: "",
        food_image: "",
        food_diet: "",
        food_tags: [],
      });
      setPreviewError(false);
      setErros({});
    } catch (error) {
      console.error("Unable to save food items in localStorage:", error);
    }
  };

  const fieldClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-white px-4 py-3.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition duration-200 focus:ring-4 ${
      hasError
        ? "border-red-500 bg-red-50/40 focus:border-red-600 focus:ring-red-500/15"
        : "border-slate-200 hover:border-slate-300 focus:border-[#24466D] focus:ring-[#24466D]/10"
    }`;

  const labelClass = "mb-2 block text-sm font-semibold text-slate-700";
  const requiredMark = <span className="ml-1 text-red-500">*</span>;

  return (
    <main className="min-h-screen bg-[#F3F6FB] px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-6xl">
        <header className="relative mb-8 overflow-hidden rounded-3xl bg-linear-to-br from-[#24466D] via-[#315C8A] to-[#527DAA] px-6 py-8 text-white shadow-xl shadow-slate-900/10 sm:px-9 sm:py-10">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-36 border-white/5" />
          <div className="pointer-events-none absolute -bottom-28 right-40 h-64 w-64 rounded-full bg-[#315C8A]/20 blur-3xl" />
          <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F3F6FB]/25 bg-[#F3F6FB]/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F3F6FB]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B8CDE2]" />
                MEALNEST · FRESH MENU STUDIO
              </div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Create a delicious new item
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
                Give every dish a delicious first impression. Add the details, flavours and
                imagery that make your menu irresistible.
              </p>
            </div>
            <div className="hidden shrink-0 rounded-2xl border border-white/10 bg-white/6 px-5 py-4 backdrop-blur sm:block">
              <p className="text-xs font-medium uppercase tracking-widest text-[#F3F6FB]/80">
                THE KITCHEN
              </p>
              <p className="mt-1 text-lg font-semibold text-white">
                Your menu, your flavour
              </p>
            </div>
          </div>
        </header>

        <form onSubmit={SubmitFoodForm} className="space-y-6">
          {/* Basic information */}
          <section className="overflow-hidden rounded-2xl border border-[#D8E2ED] bg-white shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
            <div className="flex items-center gap-4 border-b border-[#DCE5EF] px-5 py-5 sm:px-7">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E2ECF6] text-lg font-bold text-[#24466D]">
                01
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                  Basic information
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                  Name, category, cuisine and menu description
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-5 p-5 sm:grid-cols-2 sm:p-7">
              <div className="sm:col-span-2">
                <label className={labelClass}>Food name{requiredMark}</label>
                <input
                  type="text"
                  name="food_name"
                  aria-invalid={!!errors.food_name}
                  value={allFoodData.food_name}
                  onChange={AllFoodDetails}
                  placeholder="e.g. Truffle Mushroom Risotto"
                  className={fieldClass(!!errors.food_name)}
                />
                {errors.food_name && <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.food_name}</p>}
              </div>

              <div>
                <label className={labelClass}>Food category{requiredMark}</label>
                <select
                  name="food_category"
                  aria-invalid={!!errors.food_category}
                  value={allFoodData.food_category}
                  onChange={AllFoodDetails}
                  className={fieldClass(!!errors.food_category)}
                >
                  <option value="">Select a category</option>
                  {foodCategories.map((category) => (
                    <option key={category.value} value={category.value}>{category.label}</option>
                  ))}
                </select>
                {errors.food_category && <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.food_category}</p>}
              </div>

              <div>
                <label className={labelClass}>Cuisine type{requiredMark}</label>
                <select
                  name="food_cuisine"
                  aria-invalid={!!errors.food_cuisine}
                  value={allFoodData.food_cuisine}
                  onChange={AllFoodDetails}
                  className={fieldClass(!!errors.food_cuisine)}
                >
                  <option value="">Select a cuisine</option>
                  {cuisineTypes.map((cuisine) => (
                    <option key={cuisine.value} value={cuisine.value}>{cuisine.label}</option>
                  ))}
                </select>
                {errors.food_cuisine && <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.food_cuisine}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Price ($){requiredMark}</label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">$</span>
                  <input
                    type="number"
                    name="food_price"
                  aria-invalid={!!errors.food_price}
                    value={allFoodData.food_price}
                    onChange={AllFoodDetails}
                    placeholder="0.00"
                    className={`${fieldClass(!!errors.food_price)} pl-9`}
                  />
                </div>
                {errors.food_price && <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.food_price}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Description{requiredMark}</label>
                <textarea
                  name="food_description"
                  aria-invalid={!!errors.food_description}
                  value={allFoodData.food_description}
                  onChange={AllFoodDetails}
                  rows={4}
                  placeholder="Describe the ingredients, flavour and what makes this dish special..."
                  className={`${fieldClass(!!errors.food_description)} min-h-28 resize-y`}
                />
                {errors.food_description && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.food_description}</p>}
              </div>
            </div>
          </section>

          {/* Food image */}
          <section className="overflow-hidden rounded-2xl border border-[#D8E2ED] bg-white shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
            <div className="flex items-center gap-4 border-b border-[#DCE5EF] px-5 py-5 sm:px-7">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E2ECF6] text-lg font-bold text-[#24466D]">
                02
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 sm:text-lg">Food imagery</h2>
                <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">Showcase your dish with a mouth-watering photo</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-7 p-5 sm:p-7 lg:grid-cols-[1fr_260px] lg:items-center">
              <div>
                <label className={labelClass}>Image URL{requiredMark}</label>
                <input
                  type="text"
                  name="food_image"
                  aria-invalid={!!errors.food_image}
                  value={allFoodData.food_image}
                  onChange={(e) => {
                    AllFoodDetails(e);
                    setPreviewError(false);
                  }}
                  placeholder="https://images.unsplash.com/..."
                  className={fieldClass(!!errors.food_image)}
                />
                <p className="mt-2 text-xs leading-5 text-slate-500">
                  Use a direct image link. A landscape or square image with good lighting works best.
                </p>
                {errors.food_image && <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.food_image}</p>}
              </div>

              <div className="group relative mx-auto aspect-square w-full max-w-65 overflow-hidden rounded-2xl border border-slate-200 bg-[#F3F6FB] shadow-inner">
                {allFoodData.food_image ? (
                  !previewError ? (
                    <img
                      src={allFoodData.food_image}
                      alt="Food Preview"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={() => setPreviewError(true)}
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center p-5 text-center">
                      <svg className="mb-3 h-9 w-9 text-[#315C8A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 9v3m0 4h.01M10.3 3.9 2.7 17.1A2 2 0 0 0 4.4 20h15.2a2 2 0 0 0 1.7-2.9L13.7 3.9a2 2 0 0 0-3.4 0Z" />
                      </svg>
                      <span className="text-sm font-semibold text-[#24466D]">Image unavailable</span>
                      <span className="mt-1 text-xs text-slate-500">Check the URL and try again.</span>
                    </div>
                  )
                ) : (
                  <div className="flex h-full flex-col items-center justify-center p-5 text-center">
                    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#24466D] shadow-sm">
                      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M4 16.5 8.5 12l3 3L16 10.5l4 4M6 20h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z" />
                        <circle cx="8.5" cy="8.5" r="1.2" />
                      </svg>
                    </div>
                    <span className="text-sm font-semibold text-slate-700">Image preview</span>
                    <span className="mt-1 text-xs text-slate-400">Your dish photo will appear here</span>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Preferences */}
          <section className="overflow-hidden rounded-2xl border border-[#D8E2ED] bg-white shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
            <div className="flex items-center gap-4 border-b border-[#DCE5EF] px-5 py-5 sm:px-7">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E2ECF6] text-lg font-bold text-[#24466D]">
                03
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 sm:text-lg">Preferences & characteristics</h2>
                <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">Add the flavour profile and dietary details</p>
              </div>
            </div>

            <div className="space-y-8 p-5 sm:p-7">
              <div>
                <label className={labelClass}>Dietary preference{requiredMark}</label>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {dietOptions.map((diet) => (
                    <label
                      key={diet.value}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 transition-all duration-200 ${
                        allFoodData.food_diet === diet.value
                          ? "border-[#315C8A] bg-[#D5E4F2] shadow-sm"
                          : errors.food_diet
                            ? "border-red-300 bg-red-50/40 hover:border-red-500"
                            : "border-slate-200 bg-white hover:border-[#315C8A] hover:bg-[#EAF1F8]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="food_diet"
                        value={diet.value}
                        checked={allFoodData.food_diet === diet.value}
                        onChange={AllFoodDetails}
                        className="h-4 w-4 border-slate-300 text-[#24466D] focus:ring-[#315C8A]"
                      />
                      <span className="text-sm font-medium text-slate-700">{diet.label}</span>
                    </label>
                  ))}
                </div>
                {errors.food_diet && <p className="mt-2 text-xs font-semibold text-red-600">{errors.food_diet}</p>}
              </div>

              <div className="border-t border-[#DCE5EF] pt-7">
                <label className={labelClass}>Food tags{requiredMark}</label>
                <p className="mb-4 text-xs font-medium text-[#24466D]">Select all characteristics that describe this item.</p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {foodTags.map((tag, index) => {
                    const selected = allFoodData.food_tags.includes(tag.value);
                    const tagStyles = [
                      "checked:border-[#B8CDE2] checked:bg-[#E2ECF6]",
                      "checked:border-[#315C8A] checked:bg-[#E2ECF6]",
                      "checked:border-[#315C8A] checked:bg-[#E2ECF6]",
                      "checked:border-[#315C8A] checked:bg-[#E2ECF6]",
                    ];
                    return (
                      <label
                        key={tag.value}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-3 transition-all duration-200 ${
                          selected
                            ? "border-[#315C8A] bg-[#D5E4F2] shadow-sm"
                            : errors.food_tags
                              ? "border-red-300 bg-red-50/40 hover:border-red-500 hover:bg-red-50"
                              : "border-[#C9D9E8] hover:border-[#315C8A] hover:bg-[#E2ECF6]"
                        }`}
                      >
                        <input
                          type="checkbox"
                          name="food_tags"
                          value={tag.value}
                          checked={selected}
                          onChange={AllFoodDetails}
                          className={`h-4 w-4 rounded border-slate-300 text-[#24466D] focus:ring-[#315C8A] ${tagStyles[index % tagStyles.length]}`}
                        />
                        <span className="text-sm font-medium text-slate-700">{tag.label}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.food_tags && <p className="mt-2 text-xs font-semibold text-red-600">{errors.food_tags}</p>}
              </div>
            </div>
          </section>

          {/* Actions */}
          <div className="flex flex-col-reverse gap-3 rounded-2xl border border-[#D8E2ED] bg-white p-4 shadow-[0_8px_30px_rgba(15,23,42,0.04)] sm:flex-row sm:justify-end sm:p-5">
            <button
              type="reset"
              onClick={() => {
                setAllFoodData({
                  food_name: "",
                  food_category: "",
                  food_cuisine: "",
                  food_price: "",
                  food_description: "",
                  food_image: "",
                  food_diet: "",
                  food_tags: [],
                });
                setPreviewError(false);
                setErros({});
              }}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-600 transition-all hover:border-slate-300 hover:bg-[#EAF1F8] focus:outline-none focus:ring-4 focus:ring-slate-200"
            >
              Reset form
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#24466D] via-[#315C8A] to-[#527DAA] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#24466D]/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#24466D]/25 focus:outline-none focus:ring-4 focus:ring-[#315C8A]/20 active:translate-y-0"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12h18M5 12a7 7 0 0 1 14 0M8 18h8" />
              </svg>
              Add to menu
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
