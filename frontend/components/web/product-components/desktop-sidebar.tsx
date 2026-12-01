import React from "react";
import FilterContent from "./filter-content";
const DesktopSideBar = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  price ,
  setPrice,
  onClearFilters,
}: {
  categories :string[] ,
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  price : number;
  setPrice:(price:number)=>void;
  onClearFilters: () => void;
}) => {
  return (
    <aside className="hidden w-64 shrink-0 rounded-xl border border-slate-200 p-5 lg:block">
      <FilterContent
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        price = {price}
        setPrice = {setPrice}
        onClearFilters={onClearFilters}
      />
    </aside>
  );
};

export default DesktopSideBar;
