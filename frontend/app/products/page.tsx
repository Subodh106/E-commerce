"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import BreadCrumb from "@/components/web/product-components/bread-crumb";
import ProductCard from "@/components/web/product-components/product-card";
import DesktopSideBar from "@/components/web/product-components/desktop-sidebar";
import Pagination from "@/components/web/product-components/pagination";
import SearchItem from "@/components/web/product-components/search";
import FilterContent from "@/components/web/product-components/filter-content";
import { useProducts } from "@/hooks/query-hooks/product/use-product";
import { useCategories } from "@/hooks/query-hooks/category/use-categories";

const PRODUCT_PAGE_SIZE = 10;

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading products...</div>}>
      <ShopContent />
    </Suspense>
  );
}

function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedCategory = searchParams.get("category") ?? "All Categories";
  const [sort, setSort] = useState("price-asc");
  const [mobileFilter, setMobileFilter] = useState(false);
  const[page,setPage] = useState<number>(0);
  const[search ,setSearch] = useState<string>("");
  const[price , setPrice] = useState<number>(500);
  const setSelectedCategory = (category: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category === "All Categories") {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    setPage(0);
    const query = params.toString();
    router.replace(query ? `/products?${query}` : "/products", { scroll: false });
  };
  const setSearchAndResetPage = (value: string) => {
    setSearch(value);
    setPage(0);
  };
  const setPriceAndResetPage = (value: number) => {
    setPrice(value);
    setPage(0);
  };
  const clearFilters = () => {
    setSelectedCategory("All Categories");
    setPrice(500);
    setSearch("");
    setSort("price-asc");
  };
  const { data: categoryData = [] } = useCategories();
  const categories = ["All Categories", ...categoryData.map((category) => category.category)];
  const { data: products = [], isLoading, isError } = useProducts({
    search,
    selectedCategory: selectedCategory === "All Categories" ? undefined : selectedCategory,
    price,
    page,
    size: PRODUCT_PAGE_SIZE,
    direction: sort === "price-asc" ? "asc" : "desc",
    sortBy: "price",
  });

 return (
    <main className="min-h-screen bg-white text-slate-900 dark:bg-slate-950  dark:text-zinc-100 transition-colors duration-200">
      {/* Breadcrumb */}
        <BreadCrumb/>

      <div className="mx-auto flex max-w-7xl gap-8 px-5 py-8">
        {/* Desktop Sidebar */}
        <DesktopSideBar categories = {categories}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                price = {price}
                setPrice = {setPriceAndResetPage}
                onClearFilters={clearFilters}
                />

        {/* Mobile Filter */}
        {mobileFilter && (
          <div className="fixed inset-0 z-50 bg-black/30 lg:hidden" onClick={()=>setMobileFilter(false)} >
            <div className="absolute right-0 h-full w-80 overflow-y-auto bg-white dark:bg-slate-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-200 p-6">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-lg font-semibold">Filters</h2>

                <button
                  onClick={() => setMobileFilter(false)}
                  className="rounded-lg p-2 hover:bg-slate-100 cursor-pointer dark:bg-slate-950 dark:hover:bg-late-800"
                >
                  <X size={20} />
                </button>
              </div>

              <FilterContent
                categories = {categories}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                price = {price}
                setPrice ={setPriceAndResetPage}
                onClearFilters={clearFilters}
              />
            </div>
          </div>
        )}

        {/* Main */}
        <section className="min-w-0 flex-1">
          {/* Header */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold">All Products</h1>
              <p className="mt-1 text-sm text-slate-500">
                Showing {products.length} {products.length === 1 ? "product" : "products"}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setMobileFilter(true)}
                className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm lg:hidden cursor-pointer"
              >
                <SlidersHorizontal size={16} />
                Filters
              </button>

              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value);
                    setPage(0);
                  }}
                  className="appearance-none rounded-lg border border-slate-300 py-2 pl-4 pr-10 text-sm  cursor-pointer"
                >
                  <option className="dark:bg-slate-950 dark:text-slate-300 text-slate-900" value="price-asc">Price: Low to High</option>
                  <option className="dark:bg-slate-950 dark:text-slate-300 text-slate-900" value="price-desc">Price: High to Low</option>
                </select>

                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                />
              </div>
            </div>
          </div>

          {/* Search */}
            <SearchItem search={search} setSearch={setSearchAndResetPage}/>

          {/* Products */}
          {isLoading ? (
            <div className="flex min-h-80 items-center justify-center">Loading products...</div>
          ) : isError ? (
            <div className="flex min-h-80 items-center justify-center text-red-600">
              Unable to load products. Please try again.
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <div className="flex min-h-80 items-center justify-center rounded-xl border border-dashed border-slate-300">
              <div className="text-center">
                <p className="font-medium">No products found</p>
                <p className="mt-1 text-sm text-slate-500">
                  Try another category.
                </p>
              </div>
            </div>
          )}

          {/* Pagination */}
            <Pagination
              page={page}
              setPage={setPage}
              hasNextPage={products.length === PRODUCT_PAGE_SIZE}
            />
        </section>
      </div>
    </main>
  );
}