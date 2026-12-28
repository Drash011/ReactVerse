import {
  PackagePlus,
  ImagePlus,
  Sparkles,
  Info,
  CalendarDays,
  IndianRupee,
  Layers3,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import { toast } from "react-toastify";

export type productType = {
  id: number;
  p_name: string;
  p_category: string;
  p_brand: string;
  p_skin: string;
  p_price: string;
  p_stock: number;
  p_expiry: string;
  p_type: string;
  p_benefit: string[];
  p_image: string;
  p_description: string;
};

export default function AddProduct() {
  const categories = [
    "Skincare",
    "Haircare",
    "Makeup",
    "Personal Care",
    "Fragrance",
    "Bath & Body",
    "Beauty Tools",
    "Nail Care",
    "Lip Care",
    "Eye Care",
    "Sun Care",
    "Men's Grooming",
    "Face Care",
    "Body Care",
    "Hair Styling",
  ];

  const skinTypes = [
    "All Skin Types",
    "Normal Skin",
    "Dry Skin",
    "Very Dry Skin",
    "Oily Skin",
    "Very Oily Skin",
    "Combination Skin",
    "Sensitive Skin",
    "Acne-Prone Skin",
    "Mature Skin",
    "Dehydrated Skin",
    "Not Applicable",
  ];

  const productTypes = [
    "Organic",
    "Natural",
    "Synthetic",
    "Vegan",
    "Hypoallergenic",
    "Fragrance-Free",
    "Dermatologically Tested",
    "Cruelty-Free",
  ];

  const benefit = [
    "Hydrating",
    "Moisturizing",
    "Brightening",
    "Anti-Aging",
    "Acne Control",
    "Oil Control",
    "Skin Repair",
    "Nourishing",
    "Waterproof",
    "Frizz Control",
    "Hair Strengthening",
    "Deep Cleansing",
    "Exfoliating",
    "Smoothing",
    "Smooth Finish",
    "Shine Enhancement",
    "Damage Repair",
    "UV Protection",
    "Quick Drying",
  ];

  const inputStyle =
    "w-full rounded-xl border border-[#e7e9e2] bg-[#fafbf8] px-4 py-3.5 text-sm font-medium text-[#26352c] outline-none placeholder:text-[#a6aea6] transition-all duration-300 hover:border-[#9bad91] hover:bg-white focus:border-[#78936e] focus:bg-white focus:ring-4 focus:ring-[#879b78]/10";

  const labelStyle =
    "mb-2.5 block text-[13px] font-bold tracking-wide text-[#354438]";

  const sectionStyle = "transition-all duration-300";

  const [product, setProduct] = useState<productType>(() => ({
    id: Math.floor(10000 + Math.random() * 99999),
    p_name: "",
    p_category: "",
    p_brand: "",
    p_skin: "",
    p_price: "",
    p_stock: 0,
    p_expiry: "",
    p_type: "",
    p_benefit: [],
    p_image: "",
    p_description: "",
  }));

  const [errorMsg, setErrorMsg] = useState<any>({});

  const validation = () => {
    const error: any = {};

    if (!product.p_name) {
      error.p_name = "Product name is required...";
    }

    if (!product.p_category) {
      error.p_category = "Product category is required...";
    }

    if (!product.p_brand) {
      error.p_brand = "Product brand is required...";
    }

    if (!product.p_skin) {
      error.p_skin = "Skin Type is required...";
    }

    if (!product.p_price) {
      error.p_price = "Product price is required...";
    }

    if (product.p_stock === 0) {
      error.p_stock = "Product stock is required...";
    }

    if (!product.p_expiry) {
      error.p_expiry = "Product expiry date is required...";
    }

    if (!product.p_type) {
      error.p_type = "Product type is required...";
    }

    if (product.p_benefit.length === 0) {
      error.p_benefit = "Product benefits are required...";
    }

    if (!product.p_image) {
      error.p_image = "Product image is required...";
    }

    if (!product.p_description) {
      error.p_description = "Product description is required...";
    }

    setErrorMsg(error);

    return Object.keys(error).length;
  };

  function addProduct(event: any) {
    event.preventDefault();

    if (validation() !== 0) {
      return;
    }

    const allProduct = JSON.parse(localStorage.getItem("allProduct") || "[]");

    allProduct.push(product);

    localStorage.setItem("allProduct", JSON.stringify(allProduct));

    toast.success(`${product.p_name} added successfully`);

    setProduct({
      id: Math.floor(10000 + Math.random() * 99999),
      p_name: "",
      p_category: "",
      p_brand: "",
      p_skin: "",
      p_price: "",
      p_stock: 0,
      p_expiry: "",
      p_type: "",
      p_benefit: [],
      p_image: "",
      p_description: "",
    });
  }

  const setOnChange = (event: any) => {
    const name = event.target.name;
    let value = event.target.value;

    if (name === "p_stock") {
      value = Number(value);
    }

    if (name !== "p_benefit") {
      setProduct((state) => ({ ...state, [name]: value }));
    } else {
      const checked = event.target.checked;

      setProduct((state) => ({
        ...state,
        [name]: checked
          ? [...state.p_benefit, value]
          : state.p_benefit.filter((tag) => tag !== value),
      }));
    }

    console.log({ product });
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7f8f4] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#dce8d5]/50 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-[#e8e4d7]/60 blur-[110px]" />

      <div className="relative mx-auto max-w-5xl">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#dce5d6] bg-white/80 px-4 py-2 shadow-sm">
              <Sparkles size={14} className="text-[#78936e]" />
              <span className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#71876b]">
                Product Management Studio
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-[-1.5px] text-[#26352c] sm:text-5xl">
              Add New{" "}
              <span className="bg- linear-to-r from-[#78936e] to-[#a2ae83] bg-clip-text text-transparent">
                Product.
              </span>
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-7 text-[#849087]">
              Bring your beauty collection to life. Add product details, define
              its features and build your inventory.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start rounded-2xl border border-[#e5e9df] bg-white/80 px-4 py-3.5 shadow-[0_5px_20px_rgba(40,60,40,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:self-auto">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf3e9] text-[#718b67]">
              <PackagePlus size={20} />
            </div>

            <div>
              <p className="text-xs font-bold text-[#354438]">New Entry</p>
              <p className="mt-1 text-[10px] font-medium tracking-wide text-[#9aa39a]">
                PRODUCT DETAILS
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={addProduct}
          className="overflow-hidden rounded-[28px] border border-[#e6e9e1] bg-white shadow-[0_20px_70px_rgba(42,57,43,0.07)]"
        >
          <div className="relative overflow-hidden border-b border-[#e9ede5] bg- linear-to-r from-[#f0f4eb] via-[#fbfcf9] to-[#f5f2e9] px-6 py-8 sm:px-10">
            <div className="pointer-events-none absolute -right-10 -top-24 h-64 w-64 rounded-full border border-[#dce5d5]/60" />
            <div className="pointer-events-none absolute -right-2 -top-16 h-48 w-48 rounded-full border border-[#dce5d5]/60" />

            <div className="relative flex items-center gap-4">
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[#63866b] via-[#456d50] to-[#294b35] text-white shadow-lg shadow-[#365d45]/20 transition-all duration-500 group-hover:-translate-y-1 group-hover:rotate-[-8deg] group-hover:scale-105 group-hover:shadow-xl group-hover:shadow-[#365d45]/30">
                <Layers3
                  size={24}
                  strokeWidth={2.5}
                  absoluteStrokeWidth
                  className="relative z-10 block shrink-0 text-white"
                />
              </div>

              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[2.5px] text-[#82967a]">
                  Collection Details
                </p>
                <h2 className="text-xl font-bold tracking-tight text-[#29382e]">
                  Product Information
                </h2>
                <p className="mt-1 text-xs text-[#89938a]">
                  Complete your product information below.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-11 p-6 sm:p-10">
            <section className={sectionStyle}>
              <div className="mb-7 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf3e9] text-xs font-extrabold text-[#718b67]">
                  01
                </span>

                <div>
                  <h3 className="text-base font-bold tracking-tight text-[#2e3b32]">
                    Basic Information
                  </h3>
                  <p className="mt-1 text-xs text-[#a0a99f]">
                    General details about your product
                  </p>
                </div>

                <div className="ml-auto hidden h-px flex-1 bg-[#edf0e9] sm:block" />
              </div>

              <div className="grid grid-cols-1 gap-x-7 gap-y-6 md:grid-cols-2">
                {/* Product Name */}
                <div className="group">
                  <label className={labelStyle}>
                    Product Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="p_name"
                    onChange={setOnChange}
                    placeholder="Enter product name"
                    className={`${inputStyle} ${errorMsg.p_name ? "border-red-600 bg-red-50/70 shadow-md shadow-red-500/10 hover:border-red-600 hover:bg-red-50 focus:border-red-600 focus:bg-red-50/70 focus:ring-red-500/10" : "border-[#e7e9e2] focus:border-[#78936e] focus:ring-[#879b78]/10"}`}
                  />
                  <span className="text-red-600 text-xs font-medium">
                    {errorMsg.p_name}
                  </span>
                </div>

                {/* Product Category */}
                <div className="group">
                  <label className={labelStyle}>
                    Product Category <span className="text-rose-500">*</span>
                  </label>
                  <select
                    name="p_category"
                    onChange={setOnChange}
                    className={`${inputStyle} ${errorMsg.p_category ? "border-red-600 bg-red-50/70 shadow-md shadow-red-500/10 hover:border-red-600 hover:bg-red-50 focus:border-red-600 focus:bg-red-50/70 focus:ring-red-500/10" : "border-[#e7e9e2] focus:border-[#78936e] focus:ring-[#879b78]/10"}`}
                  >
                    <option value="">Select product category</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  <span className="text-red-600 text-xs font-medium">
                    {errorMsg.p_category}
                  </span>
                </div>

                {/* Brand Name */}
                <div className="group">
                  <label className={labelStyle}>
                    Brand Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="p_brand"
                    onChange={setOnChange}
                    placeholder="Enter brand name"
                    className={`${inputStyle} ${errorMsg.p_brand ? "border-red-600 bg-red-50/70 shadow-md shadow-red-500/10 hover:border-red-600 hover:bg-red-50 focus:border-red-600 focus:bg-red-50/70 focus:ring-red-500/10" : "border-[#e7e9e2] focus:border-[#78936e] focus:ring-[#879b78]/10"}`}
                  />
                  <span className="text-red-600 text-xs font-medium">
                    {errorMsg.p_brand}
                  </span>
                </div>

                {/* Skin Type */}
                <div className="group">
                  <label className={labelStyle}>Skin Type</label>
                  <select
                    name="p_skin"
                    onChange={setOnChange}
                    className={`${inputStyle} ${errorMsg.p_skin ? "border-red-600 bg-red-50/70 shadow-md shadow-red-500/10 hover:border-red-600 hover:bg-red-50 focus:border-red-600 focus:bg-red-50/70 focus:ring-red-500/10" : "border-[#e7e9e2] focus:border-[#78936e] focus:ring-[#879b78]/10"}`}
                  >
                    <option value="">Select skin type</option>
                    {skinTypes.map((skin) => (
                      <option key={skin} value={skin}>
                        {skin}
                      </option>
                    ))}
                  </select>
                  <span className="text-red-600 text-xs font-medium">
                    {errorMsg.p_skin}
                  </span>
                </div>
              </div>
            </section>

            <div className="h-px bg- linear-to-r from-transparent via-[#e6ebe2] to-transparent" />

            <section>
              <div className="mb-7 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf3e9] text-xs font-extrabold text-[#718b67]">
                  02
                </span>

                <div>
                  <h3 className="text-base font-bold tracking-tight text-[#2e3b32]">
                    Pricing & Inventory
                  </h3>
                  <p className="mt-1 text-xs text-[#a0a99f]">
                    Manage pricing and product availability
                  </p>
                </div>

                <div className="ml-auto hidden h-px flex-1 bg-[#edf0e9] sm:block" />
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Product Price */}
                <div>
                  <label className={labelStyle}>
                    Product Price <span className="text-rose-500">*</span>
                  </label>

                  <div className="relative">
                    <IndianRupee
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b9a83]"
                    />
                    <input
                      type="number"
                      name="p_price"
                      onChange={setOnChange}
                      placeholder="Enter product price"
                      className={`${inputStyle} pl-11 ${errorMsg.p_price ? "border-red-600 bg-red-50/70 shadow-md shadow-red-500/10 hover:border-red-600 hover:bg-red-50 focus:border-red-600 focus:bg-red-50/70 focus:ring-red-500/10" : "border-[#e7e9e2] focus:border-[#78936e] focus:ring-[#879b78]/10"}`}
                    />
                  </div>
                  <span className="mt-1 block text-red-600 text-xs font-medium">
                    {errorMsg.p_price}
                  </span>
                </div>

                {/* Stock Quantity */}
                <div>
                  <label className={labelStyle}>
                    Stock Quantity <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="p_stock"
                    onChange={setOnChange}
                    placeholder="Enter available quantity"
                    className={`${inputStyle} ${errorMsg.p_stock ? "border-red-600 bg-red-50/70 shadow-md shadow-red-500/10 hover:border-red-600 hover:bg-red-50 focus:border-red-600 focus:bg-red-50/70 focus:ring-red-500/10" : "border-[#e7e9e2] focus:border-[#78936e] focus:ring-[#879b78]/10"}`}
                  />
                  <span className="text-red-600 text-xs font-medium">
                    {errorMsg.p_stock}
                  </span>
                </div>

                {/* Expiry Date */}
                <div>
                  <label className={labelStyle}>
                    Expiry Date <span className="text-rose-500">*</span>
                  </label>

                  <div className="relative">
                    <CalendarDays
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b9a83]"
                    />
                    <input
                      type="date"
                      name="p_expiry"
                      onChange={setOnChange}
                      className={`${inputStyle} pl-11 ${errorMsg.p_expiry ? "border-red-600 bg-red-50/70 shadow-md shadow-red-500/10 hover:border-red-600 hover:bg-red-50 focus:border-red-600 focus:bg-red-50/70 focus:ring-red-500/10" : "border-[#e7e9e2] focus:border-[#78936e] focus:ring-[#879b78]/10"}`}
                    />
                  </div>
                  <span className="mt-1 block text-red-600 text-xs font-medium">
                    {errorMsg.p_expiry}
                  </span>
                </div>
              </div>
            </section>

            <div className="h-px bg- linear-to-r from-transparent via-[#e6ebe2] to-transparent" />

            <section>
              <div className="mb-7 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf3e9] text-xs font-extrabold text-[#718b67]">
                  03
                </span>

                <div>
                  <h3 className="text-base font-bold tracking-tight text-[#2e3b32]">
                    Product Classification
                  </h3>
                  <p className="mt-1 text-xs text-[#a0a99f]">
                    Define product type and its benefits
                  </p>
                </div>

                <div className="ml-auto hidden h-px flex-1 bg-[#edf0e9] sm:block" />
              </div>

              {/* Product Type */}
              <div className="mb-8">
                <label className={`${labelStyle} mb-4`}>
                  Product Type <span className="text-rose-500">*</span>
                </label>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {productTypes.map((type) => (
                    <label
                      key={type}
                      className={`group flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#e7eae3] bg-[#fafbf8] px-3 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#9aad8e] hover:bg-[#f1f5ed] hover:shadow-md hover:shadow-[#879b78]/10 has-checked:border-[#78936e] has-checked:bg-[#eef4e9] has-checked:shadow-sm ${errorMsg.p_type
                          ? "border-red-600 bg-red-50/70 shadow-md shadow-red-500/10 hover:border-red-600 hover:bg-red-50 has-checked:border-red-600 has-checked:bg-red-50"
                          : ""
                        }`}
                    >
                      <input
                        type="radio"
                        name="p_type"
                        onChange={setOnChange}
                        value={type}
                        className={`h-4 w-4 ${errorMsg.p_type ? "accent-red-600" : "accent-[#718b67]"}`}
                      />
                      <span className="text-xs font-semibold text-[#667468] transition-colors group-hover:text-[#506b4d]">
                        {type}
                      </span>
                    </label>
                  ))}
                </div>
                <span className="text-red-600 text-xs font-medium">
                  {errorMsg.p_type}
                </span>
              </div>

              {/* Product Benefits */}
              <div>
                <label className={`${labelStyle} mb-4`}>
                  Product Benefits <span className="text-rose-500">*</span>
                </label>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {benefit.map((benefit) => (
                    <label
                      key={benefit}
                      className={`group flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#e7eae3] bg-[#fafbf8] px-3 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#9aad8e] hover:bg-[#f1f5ed] hover:shadow-md hover:shadow-[#879b78]/10 has-checked:border-[#78936e] has-checked:bg-[#eef4e9] ${errorMsg.p_benefit
                          ? "border-red-600 bg-red-50/70 shadow-md shadow-red-500/10 hover:border-red-600 hover:bg-red-50 has-checked:border-red-600 has-checked:bg-red-50"
                          : ""
                        }`}
                    >
                      <input
                        type="checkbox"
                        name="p_benefit"
                        onChange={setOnChange}
                        value={benefit}
                        className={`h-4 w-4 rounded ${errorMsg.p_benefit ? "accent-red-600" : "accent-[#718b67]"}`}
                      />
                      <span className="text-xs font-semibold text-[#667468] transition-colors group-hover:text-[#506b4d]">
                        {benefit}
                      </span>
                    </label>
                  ))}
                </div>
                <span className="text-red-600 text-xs font-medium">
                  {errorMsg.p_benefit}
                </span>

                <p className="mt-4 flex items-center gap-2 text-xs text-[#9aa59a]">
                  <Info size={14} className="text-[#82967a]" />
                  Select multiple benefits that describe your product.
                </p>
              </div>
            </section>

            <div className="h-px bg- linear-to-r from-transparent via-[#e6ebe2] to-transparent" />

            <section>
              <div className="mb-7 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf3e9] text-xs font-extrabold text-[#718b67]">
                  04
                </span>

                <div>
                  <h3 className="text-base font-bold tracking-tight text-[#2e3b32]">
                    Media & Description
                  </h3>
                  <p className="mt-1 text-xs text-[#a0a99f]">
                    Present your product beautifully
                  </p>
                </div>

                <div className="ml-auto hidden h-px flex-1 bg-[#edf0e9] sm:block" />
              </div>

              {/* Product Image URL */}
              <div className="mb-6">
                <label className={labelStyle}>
                  Product Image URL <span className="text-rose-500">*</span>
                </label>

                <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[minmax(0,1fr)_300px]">
                  <div>
                    <div className="relative">
                      <ImagePlus
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b9a83]"
                      />

                      <input
                        type="url"
                        name="p_image"
                        onChange={setOnChange}
                        placeholder="https://example.com/product-image.jpg"
                        className={`${inputStyle} pl-11 ${errorMsg.p_image ? "border-red-600 bg-red-50/70 shadow-md shadow-red-500/10 hover:border-red-600 hover:bg-red-50 focus:border-red-600 focus:bg-red-50/70 focus:ring-red-500/10" : "border-[#e7e9e2] focus:border-[#78936e] focus:ring-[#879b78]/10"}`}
                      />
                    </div>
                    <span className="mt-1 block text-red-600 text-xs font-medium">
                      {errorMsg.p_image}
                    </span>
                  </div>

                  <div className="group relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border border-[#e5e9df] bg-[#fafbf8] p-3 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#9bad91] hover:bg-white hover:shadow-xl hover:shadow-[#879b78]/15">
                    {product.p_image ? (
                      <img
                        src={product.p_image}
                        alt="Product Preview"
                        className="h-full w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-105"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-3 text-[#9aa697] transition-all duration-300 group-hover:scale-105 group-hover:text-[#63866b]">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf3e9] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#e1ebdc]">
                          <ImagePlus size={27} />
                        </div>

                        <span className="text-xs font-semibold tracking-wide">
                          Image Preview
                        </span>

                        <span className="text-center text-[10px]">
                          Your product image will appear here
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Product Description */}
              <div>
                <label className={labelStyle}>
                  Product Description <span className="text-rose-500">*</span>
                </label>

                <textarea
                  name="p_description"
                  value={product.p_description}
                  onChange={setOnChange}
                  rows={5}
                  placeholder="Write detailed information about your beauty product..."
                  className={`${inputStyle} resize-none leading-7 ${errorMsg.p_description ? "border-red-600 bg-red-50/70 shadow-md shadow-red-500/10 hover:border-red-600 hover:bg-red-50 focus:border-red-600 focus:bg-red-50/70 focus:ring-red-500/10" : "border-[#e7e9e2] focus:border-[#78936e] focus:ring-[#879b78]/10"}`}
                />

                {errorMsg.p_description && (
                  <span className="text-red-600 text-xs font-medium">
                    {errorMsg.p_description}
                  </span>
                )}
              </div>
            </section>
          </div>

          <div className="relative flex flex-col-reverse items-center justify-between gap-5 overflow-hidden border-t border-[#e9ede5] bg-linear-to-br from-[#f7f9f4]/90 via-[#fafbf8]/95 to-[#edf3e9]/80 px-6 py-8 backdrop-blur-xl sm:flex-row sm:px-10">
            <div className="pointer-events-none absolute -right-16 -top-20 h-40 w-40 rounded-full bg-[#dce8d5]/40 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 left-1/3 h-32 w-32 rounded-full bg-[#e5eadb]/50 blur-3xl" />

            <p className="relative flex items-center gap-2 text-xs text-[#829087]">
              <Info size={15} className="text-[#78936e]" />
              <span>
                Fields marked with{" "}
                <span className="font-bold text-rose-500">*</span> are required.
              </span>
            </p>

            <div className="relative flex w-full items-center gap-3 sm:w-auto">
              <button
                type="reset"
                className="group relative flex-1 overflow-hidden rounded-xl border border-white/80 bg-white/50 px-7 py-3.5 text-sm font-bold text-[#637467] shadow-[0_4px_20px_rgba(55,80,55,0.05)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd9c4] hover:bg-[#eaf0e6]/80 hover:text-[#365d45] hover:shadow-[0_10px_25px_rgba(55,80,55,0.12)] active:translate-y-0 active:scale-95 sm:flex-none"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Reset
                </span>

                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </button>

              <button
                type="submit"
                className="group relative flex flex-1 items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-[#52765c]/30 bg-linear-to-br from-[#63866b]/95 via-[#456d50]/95 to-[#294b35]/95 px-7 py-3.5 text-sm font-bold text-white shadow-[0_8px_25px_rgba(41,75,53,0.22)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#52765c]/50 hover:from-[#719777] hover:via-[#52765c] hover:to-[#365d45] hover:shadow-[0_14px_30px_rgba(41,75,53,0.30)] active:translate-y-0 active:scale-[0.97] sm:flex-none"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                <span className="pointer-events-none absolute inset-px rounded-[11px] border border-white/15" />

                <span className="relative z-10 flex items-center justify-center gap-2.5">
                  <CheckCircle2
                    size={17}
                    className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                  />
                  Add Product
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </button>
            </div>
          </div>
        </form>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs font-medium tracking-wide text-[#9ba497]">
          <Sparkles size={13} className="text-[#8ba17e]" />
          Thoughtfully designed for your beauty collection.
        </div>
      </div>
    </div>
  );
}
