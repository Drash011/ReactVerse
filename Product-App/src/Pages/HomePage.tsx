
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Package,
  ShoppingBag,
  MoveUpRight,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import type { productType } from "./AddProduct";

export default function HomePage() {
  const navigate = useNavigate();

  const [allProducts] = useState<productType[]>(
    JSON.parse(localStorage.getItem("allProduct") || "[]"),
  );

  const featuredProducts = allProducts.slice(0, 6);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#f5f7f2] px-5 py-10 sm:px-8 lg:px-12">
      {/* Background Atmosphere */}
      <div className="pointer-events-none absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-[#dce9d5]/60 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-[35%] h-[450px] w-[450px] rounded-full bg-[#e8e5d5]/60 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 left-[30%] h-80 w-80 rounded-full bg-[#e4eddf]/50 blur-[120px]" />

      <div className="relative mx-auto max-w-[1350px]">

        {/* Hero Section */}
        <section className="group/hero relative mb-16 overflow-hidden rounded-[32px] border border-white/80 bg-white/40 px-7 py-12 shadow-[0_20px_70px_rgba(43,64,45,0.06)] backdrop-blur-2xl transition-all duration-500 hover:border-white hover:shadow-[0_25px_80px_rgba(43,64,45,0.10)] sm:px-10 sm:py-16 lg:px-14">
          {/* Glass Decorations */}
          <div className="pointer-events-none absolute -right-20 -top-32 h-[380px] w-[380px] rounded-full border border-white/70 bg-white/10 transition-transform duration-1000 group-hover/hero:scale-110" />
          <div className="pointer-events-none absolute -right-5 -top-20 h-[260px] w-[260px] rounded-full border border-[#dce8d5]/60 transition-transform duration-1000 group-hover/hero:-translate-x-5 group-hover/hero:translate-y-5" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-48 w-48 rounded-full bg-[#dce8d5]/20 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-10 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/65 px-4 py-2 shadow-[0_5px_20px_rgba(43,64,45,0.05)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/90 hover:shadow-lg">
                <Sparkles size={13} className="text-[#78936e]" />
                <span className="text-[9px] font-extrabold uppercase tracking-[2.5px] text-[#71876b]">
                  Product Management Studio
                </span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.12] tracking-[-2px] text-[#26352c] sm:text-5xl lg:text-6xl">
                Welcome to your
                <span className="mt-2 block bg-gradient-to-r from-[#718b67] via-[#8da17c] to-[#a7b18d] bg-clip-text text-transparent">
                  Product Studio.
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-sm leading-7 text-[#849087]">
                A thoughtfully designed space to manage your products,
                organize your collection and keep everything beautifully
                connected.
              </p>
            </div>

            {/* Product Counter */}
            <div className="group/count relative flex w-fit items-center gap-4 overflow-hidden rounded-2xl border border-white/90 bg-white/60 px-5 py-4 shadow-[0_12px_35px_rgba(42,57,43,0.07)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:scale-[1.03] hover:bg-white/85 hover:shadow-[0_20px_45px_rgba(42,57,43,0.13)]">
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-0 transition-opacity duration-500 group-hover/count:opacity-100" />

              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/80 bg-gradient-to-br from-[#edf3e9] to-[#dce8d5] text-[#63866b] shadow-inner transition-transform duration-500 group-hover/count:rotate-6 group-hover/count:scale-110">
                <Package size={22} />
              </div>

              <div className="relative">
                <p className="text-3xl font-extrabold tracking-tight text-[#354438]">
                  {String(allProducts.length).padStart(2, "0")}
                </p>
                <p className="mt-1 text-[9px] font-extrabold uppercase tracking-[1.5px] text-[#9aa39a]">
                  Total Products
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Collection Section */}
        <section>
          <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-px w-8 bg-[#78936e]" />
                <p className="text-[10px] font-extrabold uppercase tracking-[2.5px] text-[#82967a]">
                  The Collection
                </p>
              </div>

              <h2 className="text-3xl font-extrabold tracking-[-1.3px] text-[#29382e] sm:text-4xl">
                Featured Products
              </h2>

              <p className="mt-3 text-sm text-[#89938a]">
                A closer look at your product collection.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/view-product")}
              className="group/all flex w-fit items-center gap-3 rounded-xl border border-white/90 bg-white/65 px-5 py-3 text-xs font-bold text-[#526b55] shadow-[0_5px_20px_rgba(42,57,43,0.05)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd9c3] hover:bg-white hover:text-[#365d45] hover:shadow-[0_12px_25px_rgba(42,57,43,0.10)]"
            >
              View All Products
              <MoveUpRight
                size={15}
                className="transition-transform duration-300 group-hover/all:translate-x-1 group-hover/all:-translate-y-1"
              />
            </button>
          </div>

          {/* Product Grid */}
          {featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {featuredProducts.map((product, index) => (
                <div
                  key={product.id}
                  role="link"
                  tabIndex={0}
                  onClick={() =>
                    navigate(`/detail-product/${product.id}`)
                  }
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" ||
                      event.key === " "
                    ) {
                      event.preventDefault();
                      navigate(`/detail-product/${product.id}`);
                    }
                  }}
                  className="group/card relative cursor-pointer overflow-hidden rounded-[27px] border border-white/90 bg-white/65 p-3 shadow-[0_12px_35px_rgba(42,57,43,0.055)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-white hover:bg-white/85 hover:shadow-[0_28px_60px_rgba(42,57,43,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78936e]"
                >
                  {/* Top Progress Line */}
                  <div className="absolute left-0 right-0 top-0 z-30 h-[3px] overflow-hidden bg-[#e8eee3]">
                    <div className="h-full w-0 rounded-r-full bg-gradient-to-r from-[#63866b] via-[#91a77e] to-[#c0c99e] shadow-[0_0_12px_rgba(120,147,110,0.5)] transition-all duration-700 group-hover/card:w-full" />
                  </div>

                  {/* Product Image */}
                  <div className="relative h-[280px] overflow-hidden rounded-[20px] bg-[#edf0e9] sm:h-[300px]">
                    <img
                      src={product.p_image}
                      alt={product.p_name}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-110"
                    />

                    {/* Image Glass Overlay */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17251b]/25 via-transparent to-white/15 opacity-70 transition-opacity duration-500 group-hover/card:opacity-100" />

                    {/* Category Glass Badge */}
                    <div className="absolute left-4 top-4 rounded-full border border-white/80 bg-white/65 px-3.5 py-2 shadow-[0_5px_15px_rgba(0,0,0,0.05)] backdrop-blur-xl transition-all duration-300 group-hover/card:bg-white/90">
                      <span className="text-[9px] font-extrabold uppercase tracking-[1.2px] text-[#526b55]">
                        {product.p_category}
                      </span>
                    </div>

                    {/* Product Number */}
                    <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/65 text-[10px] font-extrabold text-[#526b55] shadow-sm backdrop-blur-xl transition-all duration-500 group-hover/card:rotate-12 group-hover/card:bg-white/95">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    {/* Floating Detail Arrow */}
                    <button
                      type="button"
                      aria-label={`View details of ${product.p_name}`}
                      onClick={(event) => {
                        event.stopPropagation();
                        navigate(`/detail-product/${product.id}`);
                      }}
                      className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-4 items-center justify-center rounded-full border border-white/80 bg-white/75 text-[#456d50] opacity-0 shadow-[0_8px_25px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-all duration-500 hover:scale-110 hover:bg-[#63866b] hover:text-white group-hover/card:translate-y-0 group-hover/card:opacity-100"
                    >
                      <ArrowUpRight size={19} />
                    </button>

                    {/* Bottom Glass Highlight */}
                    <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white/10 to-transparent" />
                  </div>

                  {/* Product Details */}
                  <div className="px-3 pb-4 pt-5">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <p className="truncate text-[9px] font-extrabold uppercase tracking-[1.8px] text-[#9aa39a]">
                        {product.p_brand || "Beauty Collection"}
                      </p>

                      <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#e5ecdf] bg-[#f3f7f0]/80 px-2.5 py-1.5 backdrop-blur-md">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            Number(product.p_stock) > 0
                              ? "bg-[#78936e]"
                              : "bg-red-400"
                          }`}
                        />
                        <span className="text-[8px] font-extrabold uppercase tracking-wide text-[#718b67]">
                          {Number(product.p_stock) > 0
                            ? "In Stock"
                            : "Sold Out"}
                        </span>
                      </div>
                    </div>

                    <h3 className="line-clamp-1 text-lg font-extrabold tracking-tight text-[#29382e] transition-all duration-300 group-hover/card:translate-x-1 group-hover/card:text-[#63866b]">
                      {product.p_name}
                    </h3>

                    <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-[#929b91]">
                      {product.p_description ||
                        "Explore this beautiful product from your collection."}
                    </p>

                    {/* Divider */}
                    <div className="my-5 h-px bg-gradient-to-r from-[#e1e8dc] via-[#edf0e9] to-transparent" />

                    {/* Price and Stock */}
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="mb-2 text-[9px] font-extrabold uppercase tracking-[1.8px] text-[#a0a99f]">
                          Product Price
                        </p>

                        <p className="text-2xl font-extrabold tracking-tight text-[#354438] transition-colors duration-300 group-hover/card:text-[#63866b]">
                          ₹{Number(product.p_price).toLocaleString("en-IN")}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 rounded-xl border border-white bg-white/70 px-3 py-2.5 text-[#718b67] shadow-[0_3px_12px_rgba(42,57,43,0.04)] backdrop-blur-lg transition-all duration-300 group-hover/card:border-[#dce8d5] group-hover/card:bg-[#edf3e9]">
                        <ShoppingBag size={13} />
                        <span className="text-[10px] font-bold">
                          {product.p_stock} left
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-[28px] border border-white/90 bg-white/65 px-6 py-20 text-center shadow-lg backdrop-blur-xl">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white bg-[#edf3e9] text-[#78936e] shadow-inner">
                <Package size={29} />
              </div>

              <h3 className="text-xl font-extrabold text-[#354438]">
                Your Collection is Empty
              </h3>

              <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#89938a]">
                Start building your collection by adding your first product.
              </p>
            </div>
          )}
        </section>

        {/* Premium Glass Banner */}
        <section className="group/banner relative mt-16 overflow-hidden rounded-[30px] border border-white/90 bg-gradient-to-br from-white/60 via-[#edf3e9]/70 to-[#e8eddf]/70 px-7 py-10 shadow-[0_15px_45px_rgba(42,57,43,0.06)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(42,57,43,0.10)] sm:px-10 lg:px-12">
          <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border border-white/70 bg-white/10 transition-transform duration-700 group-hover/banner:scale-110" />
          <div className="pointer-events-none absolute right-16 top-0 h-40 w-40 rounded-full bg-white/20 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
            <div>
              <div className="mb-4 flex items-center gap-2 text-[#78936e]">
                <Sparkles size={15} />
                <span className="text-[10px] font-extrabold uppercase tracking-[2px]">
                  Beautifully Organized
                </span>
              </div>

              <h2 className="text-2xl font-extrabold tracking-tight text-[#354438] sm:text-3xl">
                Your collection, your style.
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-7 text-[#849087]">
                Manage your beauty products in one elegant workspace.
              </p>
            </div>

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/70 bg-gradient-to-br from-[#78936e] to-[#456d50] text-white shadow-[0_10px_25px_rgba(69,109,80,0.25)] transition-all duration-500 group-hover/banner:rotate-6 group-hover/banner:scale-110 group-hover/banner:shadow-[0_15px_35px_rgba(69,109,80,0.35)]">
              <ArrowRight size={24} />
            </div>
          </div>
        </section>

        {/* Bottom Detail */}
        <div className="mt-9 flex items-center justify-center gap-2 text-[10px] font-semibold tracking-wide text-[#9ba497]">
          <Sparkles size={12} className="text-[#8ba17e]" />
          Crafted for a more beautiful product management experience.
        </div>
      </div>
    </div>
  );
}
