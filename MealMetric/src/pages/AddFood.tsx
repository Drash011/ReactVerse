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

      // Clear the form after successfully saving the food item.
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

  return (
    <div className="mx-auto max-w-5xl pb-12">
      {/* Page Header */}
      <div className="mb-8 border-b border-gray-200 pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
          Add New Food Item
        </h1>
        <p className="mt-2 text-base text-gray-500">
          Fill in the details below to add a new item to your food database.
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
                      : "border-gray-300 focus:border-orange-500 focus:ring-orange-500/10"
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
                      : "border-gray-300 focus:border-orange-500 focus:ring-orange-500/10"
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
                      : "border-gray-300 focus:border-orange-500 focus:ring-orange-500/10"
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
                      : "border-gray-300 focus:border-orange-500 focus:ring-orange-500/10"
                  }`}
                />
                <p className="text-red-500 text-sm">{errors.food_price}</p>
              </div>

              {/* Description field now full width */}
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
                      : "border-gray-300 focus:border-orange-500 focus:ring-orange-500/10"
                  }`}
                ></textarea>
                <p className="text-red-500 text-sm">
                  {errors.food_description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Image with Amazing Preview */}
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
                      : "border-gray-300 focus:border-orange-500 focus:ring-orange-500/10"
                  }`}
                />
                <p className="mt-2 text-xs text-gray-500">
                  Provide a direct link to a high-quality image (JPG, PNG).
                </p>
                <p className="text-red-500 text-sm">{errors.food_image}</p>
              </div>

              {/* Amazing 250px Square Image Preview */}
              <div className="relative mt-2 h-62.5 w-62.5 shrink-0 overflow-hidden rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 shadow-sm transition-all duration-300 hover:border-orange-400 hover:shadow-md group">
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
                      className="mb-3 h-10 w-10 text-gray-400 group-hover:text-orange-400 transition-colors"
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
                    <span className="text-sm font-medium text-gray-500 group-hover:text-gray-700 transition-colors">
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
                    } hover:bg-orange-50`}
                  >
                    <input
                      type="radio"
                      name="food_diet"
                      value={diet.value}
                      checked={allFoodData.food_diet === diet.value}
                      onChange={AllFoodDetails}
                      className="h-4 w-4 border-gray-300 text-orange-600 focus:ring-orange-500"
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
        <div className=" -mx-4 mt-8 flex flex-col-reverse justify-end gap-4 border-t border-gray-200 bg-white/90 px-4 py-4 backdrop-blur-md sm:mx-0 sm:rounded-2xl sm:border sm:px-6 sm:shadow-lg">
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
            className="rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-bold text-gray-700 transition-all hover:bg-gray-50 focus:outline-none focus:ring-4 focus:ring-gray-200"
          >
            Reset Form
          </button>
          <button
            type="submit"
            className="rounded-xl bg-linear-to-r from-orange-500 to-amber-500 px-8 py-3 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition-all hover:scale-[1.02] hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-orange-500/30"
          >
            Save Food Item
          </button>
        </div>
      </form>
    </div>
  );
}
