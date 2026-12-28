
import {
  Package,
  Search,
  Pencil,
  Trash2,
  Sparkles,
  Layers3,
  SlidersHorizontal,
} from "lucide-react";
import { useState } from "react";
import type { productType } from "./AddProduct";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";


export default function ViewProductPage() {
  const [allProducts, setAllProducts] = useState<productType[]>(
    JSON.parse(localStorage.getItem("allProduct") || "[]"),
  );

  const navigate = useNavigate();

  const deleteProduct = (id: number) => {

    const updatedProducts = allProducts.filter((product) => product.id !== id);

    setAllProducts(updatedProducts);

    localStorage.setItem("allProduct", JSON.stringify(updatedProducts));

    toast.success(`Product deleted successfully..`);
  }

  return (
    <div className="relative left-1/2 min-h-screen w-350 -translate-x-1/2 overflow-hidden bg-[#f7f8f4] py-8 sm:py-12 lg:py-14">
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#dce8d5]/50 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-[#e8e4d7]/60 blur-[110px]" />

      {/* 90% Screen Width Container */}
      <div className="relative mx-auto w-[90vw] max-w-none">
        {/* Page Heading */}
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#dce5d6] bg-white/80 px-4 py-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#9bad91] hover:shadow-md">
              <Sparkles size={14} className="text-[#78936e]" />
              <span className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#71876b]">
                Product Management Studio
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-[-1.5px] text-[#26352c] sm:text-5xl">
              View All{" "}
              <span className="bg-gradient-to-r from-[#78936e] to-[#a2ae83] bg-clip-text text-transparent">
                Products.
              </span>
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-7 text-[#849087]">
              Manage your beauty collection, monitor inventory and keep all your
              product information organized.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start rounded-2xl border border-[#e5e9df] bg-white/80 px-4 py-3.5 shadow-[0_5px_20px_rgba(40,60,40,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b9c9af] hover:shadow-[0_12px_30px_rgba(42,65,43,0.10)] sm:self-auto">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf3e9] text-[#718b67] transition-all duration-300 hover:rotate-6 hover:scale-110">
              <Package size={20} />
            </div>

            <div>
              <p className="text-xs font-bold text-[#354438]">
                Product Collection
              </p>
              <p className="mt-1 text-[10px] font-medium tracking-wide text-[#9aa39a]">
                INVENTORY OVERVIEW
              </p>
            </div>
          </div>
        </div>

        {/* Main Table Card */}
        <div className="group w-full overflow-hidden rounded-[24px] border border-[#e6e9e1] bg-white shadow-[0_20px_70px_rgba(42,57,43,0.07)] transition-all duration-500 hover:-translate-y-1 hover:border-[#d2ddca] hover:shadow-[0_28px_80px_rgba(42,57,43,0.12)] sm:rounded-[28px]">
          {/* Card Header */}
          <div className="relative overflow-hidden border-b border-[#e9ede5] bg-gradient-to-r from-[#f0f4eb] via-[#fbfcf9] to-[#f5f2e9] px-4 py-7 sm:px-8">
            <div className="pointer-events-none absolute -right-10 -top-24 h-64 w-64 rounded-full border border-[#dce5d5]/60 transition-transform duration-700 group-hover:scale-125" />

            <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#63866b] via-[#456d50] to-[#294b35] text-white shadow-lg shadow-[#365d45]/20 transition-all duration-300 hover:rotate-6 hover:scale-110 hover:shadow-xl">
                  <Layers3 size={23} />
                </div>

                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-[2.5px] text-[#82967a]">
                    Collection Details
                  </p>
                  <h2 className="text-xl font-bold tracking-tight text-[#29382e]">
                    Product Inventory
                  </h2>
                  <p className="mt-1 text-xs text-[#89938a]">
                    Complete overview of your products.
                  </p>
                </div>
              </div>

              {/* Search and Filter - UI Only */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="group/search relative flex-1">
                  <Search
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b9a83] transition-all duration-300 group-focus-within/search:scale-110 group-focus-within/search:text-[#456d50]"
                  />

                  <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full rounded-xl border border-[#e7e9e2] bg-white/80 py-3 pl-11 pr-4 text-sm text-[#26352c] outline-none transition-all duration-300 placeholder:text-[#a6aea6] hover:-translate-y-0.5 hover:border-[#9bad91] hover:shadow-md focus:-translate-y-0.5 focus:border-[#78936e] focus:ring-4 focus:ring-[#879b78]/10 sm:w-64"
                  />
                </div>

                <button
                  type="button"
                  className="group/filter flex items-center justify-center gap-2 rounded-xl border border-[#dce5d6] bg-white/80 px-5 py-3 text-sm font-semibold text-[#637467] transition-all duration-300 hover:-translate-y-1 hover:border-[#9bad91] hover:bg-[#edf3e9] hover:text-[#365d45] hover:shadow-lg active:translate-y-0"
                >
                  <SlidersHorizontal
                    size={16}
                    className="transition-transform duration-300 group-hover/filter:rotate-12"
                  />
                  Filter
                </button>
              </div>
            </div>
          </div>

          {/* Table Information */}
          <div className="flex flex-col justify-between gap-3 border-b border-[#edf0e9] px-4 py-5 transition-colors duration-300 hover:bg-[#fbfcf9] sm:flex-row sm:items-center sm:px-8">
            <div>
              <h3 className="text-sm font-bold text-[#354438]">
                All Products
              </h3>
              <p className="mt-1 text-xs text-[#9aa39a]">
                Product details and inventory information
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-[#829087]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#78936e]" />
              {allProducts.length} Products Listed
            </div>
          </div>

          {/* Product Table */}
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[1100px] table-fixed border-collapse text-left">
              <colgroup>
                <col className="w-[3%]" />
                <col className="w-[5%]" />
                <col className="w-[6%]" />
                <col className="w-[9%]" />
                <col className="w-[6%]" />
                <col className="w-[6%]" />
                <col className="w-[6%]" />
                <col className="w-[4%]" />
                <col className="w-[7%]" />
                <col className="w-[6%]" />
                <col className="w-[10%]" />
                <col className="w-[6%]" />
                <col className="w-[12%]" />
                <col className="w-[8%]" />
              </colgroup>

              <thead>
                <tr className="bg-[#f8faf6]">
                  {[
                    "No.",
                    "ID",
                    "Image",
                    "Product",
                    "Category",
                    "Brand",
                    "Skin",
                    "Price",
                    "Stock",
                    "Expiry",
                    "Type",
                    "Benefits",
                    "Description",
                    "Actions",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="border-b border-[#e9ede5] px-2 py-5 text-center text-[10px] font-extrabold uppercase tracking-wide text-[#71816f] transition-colors duration-300 hover:bg-[#edf3e9]"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {allProducts.length > 0 ? (
                  allProducts.map((product, index) => {
                    const benefits = product.p_benefit || [];

                    return (
                      <tr
                        key={product.id}
                        className="group/row border-b border-[#edf0e9] transition-all duration-300 hover:bg-gradient-to-r hover:from-[#f1f6ee] hover:via-[#fbfcf9] hover:to-[#f5f7f1] hover:shadow-[inset_4px_0_0_#78936e]"
                      >
                        <td className="break-words px-2 py-5 text-center text-xs font-bold text-[#9aa697] transition-colors group-hover/row:text-[#456d50]">
                          {String(index + 1).padStart(2, "0")}
                        </td>

                        <td className="break-words px-2 py-5 text-center text-xs font-bold text-[#63866b]">
                          #{product.id}
                        </td>

                        {/* Image - After ID */}
                        <td className="px-2 py-5">
                          <div className="mx-auto h-12 w-12 overflow-hidden rounded-xl border border-[#e5e9df] bg-[#fafbf8] p-1 transition-all duration-300 group-hover/row:scale-110 group-hover/row:border-[#9bad91] group-hover/row:shadow-lg">
                            <img
                              src={product.p_image}
                              alt={product.p_name}
                              className="h-full w-full rounded-lg object-cover transition-transform duration-500 hover:scale-125"
                            />
                          </div>
                        </td>

                        <td className="break-words px-2 py-5 text-xs font-bold leading-5 text-[#354438] transition-colors group-hover/row:text-[#456d50]">
                          {product.p_name}
                        </td>

                        <td className="break-words px-2 py-5 text-center text-xs font-semibold text-[#71876b]">
                          {product.p_category}
                        </td>

                        <td className="break-words px-2 py-5 text-center text-xs font-semibold text-[#667468]">
                          {product.p_brand || "-"}
                        </td>

                        <td className="break-words px-2 py-5 text-center text-xs font-medium text-[#849087]">
                          {product.p_skin || "-"}
                        </td>

                        <td className="break-words px-2 py-5 text-center text-xs font-extrabold text-[#354438]">
                          ₹{Number(product.p_price).toLocaleString("en-IN")}
                        </td>

                        <td className="break-words px-2 py-5 text-center text-xs font-bold text-[#63866b]">
                          {product.p_stock}
                        </td>

                        <td className="break-words px-2 py-5 text-center text-xs font-medium text-[#849087]">
                          {product.p_expiry || "-"}
                        </td>

                        <td className="break-words px-2 py-5 text-center text-xs font-semibold text-[#63866b]">
                          {product.p_type || "-"}
                        </td>

                        <td className="px-2 py-5">
                          <div className="flex flex-wrap justify-center gap-1.5">
                            {benefits.map((benefit, i) => (
                              <span
                                key={i}
                                className="break-words rounded-md bg-[#edf3e9] px-2 py-1.5 text-[9px] font-semibold leading-3 text-[#718b67] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#dce9d5] hover:shadow-sm"
                              >
                                {benefit}
                              </span>
                            ))}
                          </div>
                        </td>

                        <td className="px-2 py-5">
                          <p className="line-clamp-3 break-words text-[10px] leading-5 text-[#89938a] transition-colors group-hover/row:text-[#586b5a]">
                            {product.p_description}
                          </p>
                        </td>

                        {/* Action Buttons - UI Only */}
                        <td className="px-2 py-5">
                          <div className="flex flex-wrap items-center justify-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                navigate(`/edit-product/${product.id}`);
                              }}
                              title="Edit Product"
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#e1e9dc] bg-[#f3f7f0] text-[#63866b] transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-[#78936e] hover:bg-[#63866b] hover:text-white hover:shadow-md hover:shadow-[#63866b]/20 active:scale-95"
                            >
                              <Pencil size={13} />
                            </button>

                            <button
                              type="button"
                              onClick={() => deleteProduct(product.id)}
                              title="Delete Product"
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-red-500 transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-red-300 hover:bg-red-500 hover:text-white hover:shadow-md hover:shadow-red-500/20 active:scale-95"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={14} className="px-6 py-16 text-center">
                      <div className="mx-auto flex max-w-sm flex-col items-center">
                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf3e9] text-[#78936e]">
                          <Package size={27} />
                        </div>

                        <h3 className="text-base font-bold text-[#354438]">
                          No Products Found
                        </h3>

                        <p className="mt-2 text-sm text-[#89938a]">
                          Your product collection is currently empty. Add a
                          product to see it here.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="flex flex-col justify-between gap-4 bg-gradient-to-br from-[#f7f9f4]/90 via-[#fafbf8]/95 to-[#edf3e9]/80 px-4 py-6 transition-colors duration-300 hover:from-[#edf3e9] hover:to-[#f7f9f4] sm:flex-row sm:items-center sm:px-8">
            <p className="text-xs font-medium text-[#829087]">
              Showing{" "}
              <span className="font-bold text-[#354438]">
                {allProducts.length}
              </span>{" "}
              product entries
            </p>

            <div className="flex items-center gap-2 text-xs font-semibold text-[#718b67]">
              <Sparkles
                size={14}
                className="transition-transform duration-300 hover:rotate-180"
              />
              Thoughtfully organized for your beauty collection.
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-6 flex items-center justify-center gap-2 text-xs font-medium tracking-wide text-[#9ba497] transition-all duration-300 hover:-translate-y-1 hover:text-[#63866b]">
          <Sparkles size={13} className="text-[#8ba17e]" />
          Manage your products beautifully, all in one place.
        </div>
      </div>
    </div>
  );
}
