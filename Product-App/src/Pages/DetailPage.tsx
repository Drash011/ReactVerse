
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Layers3,
  Package,
  Pencil,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
} from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { productType } from "./AddProduct";

export default function DetailsPage() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [product] = useState<productType | undefined>(() => {
    const allProducts: productType[] = JSON.parse(
      localStorage.getItem("allProduct") || "[]",
    );

    return allProducts.find(
      (item) => item.id === Number(productId),
    );
  });

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f7f2] px-5">
        <div className="w-full max-w-md rounded-[28px] border border-white bg-white/75 p-10 text-center shadow-xl backdrop-blur-xl">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#edf3e9] text-[#78936e]">
            <Package size={30} />
          </div>

          <h2 className="text-2xl font-extrabold text-[#354438]">
            Product Not Found
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#89938a]">
            The product you're looking for may have been removed or does not
            exist.
          </p>

          <button
            type="button"
            onClick={() => navigate("/view-product")}
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#63866b] to-[#294b35] px-6 py-3 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <ArrowLeft size={16} />
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const benefits = product.p_benefit || [];
  const inStock = Number(product.p_stock) > 0;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#f5f7f2] px-5 py-10 sm:px-8 lg:px-12">
      {/* Background Atmosphere */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-[#dce9d5]/60 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-[35%] h-[450px] w-[450px] rounded-full bg-[#e8e5d5]/60 blur-[130px]" />

      <div className="relative mx-auto max-w-[1250px]">

        {/* Top Navigation */}
        <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 rounded-xl border border-white/90 bg-white/65 px-5 py-3 text-xs font-bold text-[#526b55] shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-x-1 hover:border-[#cbd9c3] hover:bg-white hover:shadow-lg"
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            Back
          </button>

          <div className="flex items-center gap-2 rounded-full border border-white/90 bg-white/65 px-4 py-2.5 shadow-sm backdrop-blur-xl">
            <Sparkles size={13} className="text-[#78936e]" />
            <span className="text-[9px] font-extrabold uppercase tracking-[2px] text-[#71876b]">
              Product Details
            </span>
          </div>
        </div>

        {/* Page Heading */}
        <div className="mb-9">
          <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[2.5px] text-[#82967a]">
            Your Collection / Product Overview
          </p>

          <h1 className="text-3xl font-extrabold tracking-[-1.5px] text-[#26352c] sm:text-5xl">
            Product{" "}
            <span className="bg-gradient-to-r from-[#718b67] to-[#a7b18d] bg-clip-text text-transparent">
              Details.
            </span>
          </h1>

          <p className="mt-3 text-sm leading-7 text-[#849087]">
            Explore complete information about your selected product.
          </p>
        </div>

        {/* Main Details Card */}
        <div className="group/main relative overflow-hidden rounded-[30px] border border-white/90 bg-white/60 p-4 shadow-[0_20px_70px_rgba(42,57,43,0.07)] backdrop-blur-2xl transition-all duration-500 hover:border-white hover:shadow-[0_28px_80px_rgba(42,57,43,0.12)] sm:p-7 lg:p-9">

          {/* Decorative Background */}
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-[#dce8d5]/60 transition-transform duration-1000 group-hover/main:scale-110" />

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">

            {/* Product Image */}
            <div className="relative">
              <div className="group/image relative min-h-[350px] overflow-hidden rounded-[25px] border border-white bg-gradient-to-br from-[#edf1e9] via-[#f8f9f5] to-[#e8eee3] shadow-inner sm:min-h-[500px]">
                <img
                  src={product.p_image}
                  alt={product.p_name}
                  className="absolute inset-0 h-full w-full object-contain p-5 transition-transform duration-700 ease-out group-hover/image:scale-105 sm:p-8"
                />

                {/* Image Overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#dce8d5]/20 via-transparent to-white/20" />

                {/* Category Badge */}
                <div className="absolute left-5 top-5 rounded-full border border-white/90 bg-white/70 px-4 py-2.5 shadow-lg backdrop-blur-xl transition-all duration-300 hover:bg-white/95">
                  <span className="text-[10px] font-extrabold uppercase tracking-[1.5px] text-[#526b55]">
                    {product.p_category}
                  </span>
                </div>

                {/* Product ID */}
                <div className="absolute right-5 top-5 rounded-full border border-white/90 bg-white/70 px-4 py-2.5 text-[10px] font-bold text-[#63866b] shadow-lg backdrop-blur-xl">
                  ID #{product.id}
                </div>

                {/* Image Bottom Label */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/80 bg-white/65 px-4 py-3 shadow-lg backdrop-blur-xl">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[1.5px] text-[#91a08d]">
                      Product Collection
                    </p>
                    <p className="mt-1 text-xs font-extrabold text-[#354438]">
                      {product.p_brand || "Beauty Collection"}
                    </p>
                  </div>

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf3e9] text-[#63866b]">
                    <Package size={17} />
                  </div>
                </div>
              </div>

              {/* Image Bottom Decoration */}
              <div className="mt-4 flex items-center justify-center gap-2 text-[10px] font-semibold tracking-wide text-[#9ba497]">
                <Sparkles size={12} className="text-[#8ba17e]" />
                Product visual preview
              </div>
            </div>

            {/* Product Information */}
            <div className="flex flex-col">
              {/* Brand and Stock */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[#78936e]">
                  <Layers3 size={15} />
                  <span className="text-[10px] font-extrabold uppercase tracking-[2px]">
                    {product.p_brand || "Beauty Brand"}
                  </span>
                </div>

                <div
                  className={`flex items-center gap-2 rounded-full border px-3.5 py-2 ${
                    inStock
                      ? "border-[#dce8d5] bg-[#edf4e9] text-[#63866b]"
                      : "border-red-100 bg-red-50 text-red-500"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      inStock ? "bg-[#78936e]" : "bg-red-400"
                    }`}
                  />
                  <span className="text-[9px] font-extrabold uppercase tracking-wide">
                    {inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </div>
              </div>

              {/* Product Name */}
              <h2 className="text-3xl font-extrabold leading-tight tracking-[-1.5px] text-[#29382e] sm:text-4xl">
                {product.p_name}
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#849087]">
                {product.p_description}
              </p>

              {/* Price Panel */}
              <div className="relative mt-7 overflow-hidden rounded-2xl border border-white/90 bg-gradient-to-br from-[#edf3e9]/90 via-white/70 to-[#e8eee3]/80 p-6 shadow-[0_8px_25px_rgba(42,57,43,0.04)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="pointer-events-none absolute -right-10 -top-14 h-40 w-40 rounded-full border border-[#dce8d5]/70" />

                <div className="relative flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[2px] text-[#8b9988]">
                      Product Price
                    </p>

                    <p className="text-4xl font-extrabold tracking-tight text-[#354438]">
                      ₹{Number(product.p_price).toLocaleString("en-IN")}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-white/90 bg-white/70 px-4 py-3 text-[#718b67] shadow-sm backdrop-blur-lg">
                    <ShoppingBag size={16} />
                    <span className="text-xs font-bold">
                      {product.p_stock} Units
                    </span>
                  </div>
                </div>
              </div>

              {/* Product Information Grid */}
              <div className="mt-7">
                <div className="mb-4 flex items-center gap-3">
                  <h3 className="text-sm font-extrabold text-[#354438]">
                    Product Information
                  </h3>
                  <div className="h-px flex-1 bg-gradient-to-r from-[#dce5d6] to-transparent" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="group/info rounded-xl border border-white/90 bg-white/55 p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd9c3] hover:bg-white hover:shadow-md">
                    <div className="mb-3 flex items-center gap-2 text-[#82967a]">
                      <Tag size={15} />
                      <span className="text-[9px] font-bold uppercase tracking-wide">
                        Category
                      </span>
                    </div>
                    <p className="break-words text-xs font-bold text-[#354438]">
                      {product.p_category}
                    </p>
                  </div>

                  <div className="group/info rounded-xl border border-white/90 bg-white/55 p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd9c3] hover:bg-white hover:shadow-md">
                    <div className="mb-3 flex items-center gap-2 text-[#82967a]">
                      <Sparkles size={15} />
                      <span className="text-[9px] font-bold uppercase tracking-wide">
                        Brand
                      </span>
                    </div>
                    <p className="break-words text-xs font-bold text-[#354438]">
                      {product.p_brand || "-"}
                    </p>
                  </div>

                  <div className="group/info rounded-xl border border-white/90 bg-white/55 p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd9c3] hover:bg-white hover:shadow-md">
                    <div className="mb-3 flex items-center gap-2 text-[#82967a]">
                      <ShieldCheck size={15} />
                      <span className="text-[9px] font-bold uppercase tracking-wide">
                        Skin Type
                      </span>
                    </div>
                    <p className="break-words text-xs font-bold text-[#354438]">
                      {product.p_skin || "-"}
                    </p>
                  </div>

                  <div className="group/info rounded-xl border border-white/90 bg-white/55 p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd9c3] hover:bg-white hover:shadow-md">
                    <div className="mb-3 flex items-center gap-2 text-[#82967a]">
                      <Layers3 size={15} />
                      <span className="text-[9px] font-bold uppercase tracking-wide">
                        Product Type
                      </span>
                    </div>
                    <p className="break-words text-xs font-bold text-[#354438]">
                      {product.p_type || "-"}
                    </p>
                  </div>

                  <div className="group/info rounded-xl border border-white/90 bg-white/55 p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd9c3] hover:bg-white hover:shadow-md">
                    <div className="mb-3 flex items-center gap-2 text-[#82967a]">
                      <Package size={15} />
                      <span className="text-[9px] font-bold uppercase tracking-wide">
                        Available Stock
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[#354438]">
                      {product.p_stock} Units
                    </p>
                  </div>

                  <div className="group/info rounded-xl border border-white/90 bg-white/55 p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd9c3] hover:bg-white hover:shadow-md">
                    <div className="mb-3 flex items-center gap-2 text-[#82967a]">
                      <CalendarDays size={15} />
                      <span className="text-[9px] font-bold uppercase tracking-wide">
                        Expiry Date
                      </span>
                    </div>
                    <p className="break-words text-xs font-bold text-[#354438]">
                      {product.p_expiry || "-"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Benefits */}
              <div className="mt-7">
                <div className="mb-4 flex items-center gap-3">
                  <h3 className="text-sm font-extrabold text-[#354438]">
                    Product Benefits
                  </h3>
                  <div className="h-px flex-1 bg-gradient-to-r from-[#dce5d6] to-transparent" />
                </div>

                <div className="flex flex-wrap gap-2">
                  {benefits.length > 0 ? (
                    benefits.map((benefit, index) => (
                      <span
                        key={index}
                        className="flex items-center gap-1.5 rounded-full border border-[#dce8d5] bg-[#edf4e9]/80 px-3 py-2 text-[10px] font-bold text-[#63866b] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#9bad91] hover:bg-[#dce9d5] hover:shadow-md"
                      >
                        <CheckCircle2 size={12} />
                        {benefit}
                      </span>
                    ))
                  ) : (
                    <p className="text-xs text-[#929b91]">
                      No benefits added.
                    </p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-auto flex flex-col gap-3 pt-9 sm:flex-row">
                <button
                  type="button"
                  onClick={() => navigate(`/edit-product/${product.id}`)}
                  className="group/edit flex flex-1 items-center justify-center gap-2.5 rounded-xl bg-gradient-to-br from-[#63866b] via-[#456d50] to-[#294b35] px-6 py-4 text-sm font-bold text-white shadow-[0_8px_25px_rgba(41,75,53,0.20)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(41,75,53,0.30)] active:scale-95"
                >
                  <Pencil
                    size={16}
                    className="transition-transform duration-300 group-hover/edit:rotate-[-8deg]"
                  />
                  Edit Product
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover/edit:translate-x-1"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/view-product")}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white bg-white/70 px-6 py-4 text-sm font-bold text-[#637467] shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd9c3] hover:bg-[#edf3e9] hover:text-[#456d50] hover:shadow-lg active:scale-95"
                >
                  <ArrowLeft size={16} />
                  All Products
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-8 flex items-center justify-center gap-2 text-[10px] font-semibold tracking-wide text-[#9ba497]">
          <Clock size={12} className="text-[#8ba17e]" />
          Product information from your saved collection.
        </div>
      </div>
    </div>
  );
}
