import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router";

export default function EditFood() {
  const { foodId } = useParams<{ foodId: string }>();
  const navigate = useNavigate();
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

  const [selectedFood] = useState<foodItemsDataType | undefined>(() => {
    try {
      const savedFoodItems = JSON.parse(localStorage.getItem("foodItems") || "[]");
      return savedFoodItems.find(
        (food: foodItemsDataType) => food.id === Number(foodId)
      );
    } catch (error) {
      console.error("Unable to read food items:", error);
      return undefined;
    }
  });

  const [allFoodData, setAllFoodData] = useState({
    food_name: selectedFood?.food_name || "",
    food_category: selectedFood?.food_category || "",
    food_cuisine: selectedFood?.food_cuisine || "",
    food_price: String(selectedFood?.food_price ?? ""),
    food_description: selectedFood?.food_description || "",
    food_image: selectedFood?.food_image || "",
    food_diet: selectedFood?.food_diet || "",
    food_tags: selectedFood?.food_tags || [],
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

    try {
      const savedFoodItems: foodItemsDataType[] = JSON.parse(
        localStorage.getItem("foodItems") || "[]"
      );

      const updatedFoodItem: foodItemsDataType = {
        id: Number(foodId),
        food_name: allFoodData.food_name,
        food_category: allFoodData.food_category,
        food_cuisine: allFoodData.food_cuisine,
        food_price: allFoodData.food_price,
        food_description: allFoodData.food_description,
        food_image: allFoodData.food_image,
        food_diet: allFoodData.food_diet,
        food_tags: allFoodData.food_tags,
      };

      const updatedFoodItems = savedFoodItems.map((food) =>
        food.id === Number(foodId) ? updatedFoodItem : food
      );

      localStorage.setItem("foodItems", JSON.stringify(updatedFoodItems));
      navigate("/view");
    } catch (error) {
      console.error("Unable to update food item:", error);
    }
  };

  if (!selectedFood) {
    return <Navigate to="/view" replace />;
  }

  return (
    <div className="mx-auto max-w-5xl pb-12">
      {/* Page Header */}
      <div className="mb-8 border-b border-gray-200 pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
          Edit Food Item
        </h1>
        <p className="mt-2 text-base text-gray-500">
          Update the details below to modify your food item.
        </p>
      </div>

      <form onSubmit={SubmitFoodForm} className="space-y-8">
        {/* Card 1: Basic Information */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 bg-gray-50/50 px-6 py-4">
            <h2 className="text-lg font-bold text-gray-900">
              Basic Information
            </h2>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Food Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="food_name"
                  value={allFoodData.food_name}
                  onChange={AllFoodDetails}
                  placeholder="e.g., Spicy Tuna Sushi Roll"
                  className={`w-full rounded-xl border px-4 py-3 text-sm transition-all focus:outline-none focus:ring-4 ${
                    errors.food_name
                      ? "!border-red-600 focus:!border-red-600 focus:ring-red-500/10"
                      : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500/10"
                  }`}
                />
                <p className="text-red-600 text-sm">{errors.food_name}</p>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Food Category <span className="text-red-500">*</span>
                </label>
                <select
                  name="food_category"
                  value={allFoodData.food_category}
                  onChange={AllFoodDetails}
                  className={`w-full rounded-xl border px-4 py-3 text-sm transition-all focus:outline-none focus:ring-4 ${
                    errors.food_category
                      ? "!border-red-600 focus:!border-red-600 focus:ring-red-500/10"
                      : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500/10"
                  }`}
                >
                  <option value="">Select a category</option>
                  {foodCategories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
                <p className="text-red-500 text-sm">{errors.food_category}</p>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Cuisine Type <span className="text-red-500">*</span>
                </label>
                <select
                  name="food_cuisine"
                  value={allFoodData.food_cuisine}
                  onChange={AllFoodDetails}
                  className={`w-full rounded-xl border px-4 py-3 text-sm transition-all focus:outline-none focus:ring-4 ${
                    errors.food_cuisine
                      ? "!border-red-600 focus:!border-red-600 focus:ring-red-500/10"
                      : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500/10"
                  }`}
                >
                  <option value="">Select a cuisine</option>
                  {cuisineTypes.map((cuisine) => (
                    <option key={cuisine.value} value={cuisine.value}>
                      {cuisine.label}
                    </option>
                  ))}
                </select>
                <p className="text-red-500 text-sm">{errors.food_cuisine}</p>
              </div>

              <div className="md:col-span-2">
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Price ($) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="food_price"
                  value={allFoodData.food_price}
                  onChange={AllFoodDetails}
                  placeholder="0.00"
                  className={`w-full rounded-xl border px-4 py-3 text-sm transition-all focus:outline-none focus:ring-4 ${
                    errors.food_price
                      ? "!border-red-600 focus:!border-red-600 focus:ring-red-500/10"
                      : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500/10"
                  }`}
                />
                <p className="text-red-500 text-sm">{errors.food_price}</p>
              </div>

              <div className="md:col-span-2">
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="food_description"
                  value={allFoodData.food_description}
                  onChange={AllFoodDetails}
                  rows={3}
                  placeholder="A short description of the food..."
                  className={`w-full rounded-xl border px-4 py-3 text-sm transition-all focus:outline-none focus:ring-4 ${
                    errors.food_description
                      ? "!border-red-600 focus:!border-red-600 focus:ring-red-500/10"
                      : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500/10"
                  }`}
                />
                <p className="text-red-500 text-sm">
                  {errors.food_description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Food Image */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 bg-gray-50/50 px-6 py-4">
            <h2 className="text-lg font-bold text-gray-900">Food Image</h2>
          </div>

          <div className="p-6">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="flex-1">
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Image URL <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  name="food_image"
                  value={allFoodData.food_image}
                  onChange={(e) => {
                    AllFoodDetails(e);
                    setPreviewError(false);
                  }}
                  placeholder="Paste a direct image URL (e.g., https://images.unsplash.com/...)"
                  className={`w-full rounded-xl border px-4 py-3 text-sm transition-all focus:outline-none focus:ring-4 ${
                    errors.food_image
                      ? "!border-red-600 focus:!border-red-600 focus:ring-red-500/10"
                      : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500/10"
                  }`}
                />

                <p className="mt-2 text-xs text-gray-500">
                  Provide a direct link to a high-quality image (JPG, PNG).
                </p>
                <p className="text-red-500 text-sm">{errors.food_image}</p>
              </div>

              {/* Image Preview */}
              <div className="group relative mt-2 h-62.5 w-62.5 shrink-0 overflow-hidden rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 shadow-sm transition-all duration-300 hover:border-indigo-400 hover:shadow-md">
                {allFoodData.food_image ? (
                  !previewError ? (
                    <img
                      src={allFoodData.food_image}
                      alt="Food Preview"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={() => setPreviewError(true)}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                      <svg
                        className="mb-2 h-8 w-8 text-red-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                        />
                      </svg>
                      <span className="text-sm font-medium text-red-500">
                        Failed to load image
                      </span>
                      <span className="mt-1 text-xs text-gray-500">
                        Check the URL and try again.
                      </span>
                    </div>
                  )
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                    <svg
                      className="mb-3 h-10 w-10 text-gray-400 transition-colors group-hover:text-indigo-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span className="text-sm font-medium text-gray-500 transition-colors group-hover:text-gray-700">
                      Image Preview
                    </span>
                    <span className="mt-1 text-xs text-gray-400">
                      Paste a URL to see it here
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Preferences & Tags */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 bg-gray-50/50 px-6 py-4">
            <h2 className="text-lg font-bold text-gray-900">
              Preferences & Characteristics
            </h2>
          </div>

          <div className="space-y-8 p-6">
            {/* Dietary Preference */}
            <div>
              <label className="mb-3 block text-sm font-semibold text-gray-700">
                Dietary Preference <span className="text-red-500">*</span>
              </label>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {dietOptions.map((diet) => (
                  <label
                    key={diet.value}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border p-3.5 transition-all ${
                      errors.food_diet ? "!border-red-600" : "border-gray-200"
                    } hover:bg-indigo-50`}
                  >
                    <input
                      type="radio"
                      name="food_diet"
                      value={diet.value}
                      checked={allFoodData.food_diet === diet.value}
                      onChange={AllFoodDetails}
                      className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="text-sm font-medium">{diet.label}</span>
                  </label>
                ))}
              </div>

              <p className="text-red-500 text-sm">{errors.food_diet}</p>
            </div>

            {/* Food Tags */}
            <div>
              <label className="mb-3 block text-sm font-semibold text-gray-700">
                Food Tags <span className="text-red-500">*</span>
              </label>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {foodTags.map((tag) => (
                  <label
                    key={tag.value}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border p-3.5 transition-all ${
                      errors.food_tags ? "!border-red-500" : "border-gray-200"
                    }`}
                  >
                    <input
                      type="checkbox"
                      name="food_tags"
                      value={tag.value}
                      checked={allFoodData.food_tags.includes(tag.value)}
                      onChange={AllFoodDetails}
                    />
                    <span>{tag.label}</span>
                  </label>
                ))}
              </div>

              <p className="mt-2 text-sm text-red-600">{errors.food_tags}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col-reverse justify-end gap-4 border-t border-gray-200 bg-white/90 px-4 py-4 backdrop-blur-md sm:mx-0 sm:rounded-2xl sm:border sm:px-6 sm:shadow-lg">
          <button
            type="submit"
            className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-[#24466D] via-[#1E3B60] to-[#172B4D] px-8 py-3.5 text-sm font-bold tracking-wide text-white shadow-lg shadow-[#24466D]/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#24466D]/35 active:translate-y-0 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-[#8FAFCF]/50"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <svg
              className="relative h-4 w-4 transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 7v5h-5" />
              <path d="M19 12a7 7 0 1 1-2.05-4.95L20 12" />
            </svg>
            <span className="relative">Update Food Item</span>
            <svg
              className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}


//* useEffect(()=> {
// let allFoodData= JSON.parse(localstorage.getItem.('foods')|| "[]");
// const data = allfooddata.find(food.id===Number(foodId));
// setFoodFormdata(data);
// })

// Also use useParams hook