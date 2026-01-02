import React from "react";
import { Filter, Search, ArrowUpDown } from "lucide-react";
import { ProductFilters } from "@/types/filter.type";
import { getCategories } from "@/utils/categories.utils";
import { useAppContext } from "@/context/AppContext";
import CityAutocomplete from "./city/CityAutocomplete";
import { Category } from "./category/Category";

interface SidebarFiltersProps {
  filters: ProductFilters;
  setFilters: React.Dispatch<React.SetStateAction<ProductFilters>>;
  showMobile: boolean;
  toggleMobile: () => void;
}

export const SidebarFilters: React.FC<SidebarFiltersProps> = ({
  filters,
  setFilters,
  showMobile,
  toggleMobile,
}) => {
  const { cities } = useAppContext();

  return (
    <>
      {/* Mobile Toggle */}
      <button
        className="md:hidden flex items-center justify-center gap-2 bg-white p-3 rounded-lg shadow-sm border border-antique-200 text-antique-800 font-medium mb-4"
        onClick={toggleMobile}
      >
        <Filter size={18} /> Filters
      </button>

      <aside
        className={`w-full md:w-64 flex-shrink-0 space-y-6 ${
          showMobile ? "block" : "hidden md:block"
        }`}
      >
        <div className="bg-white p-5 rounded-xl shadow-sm border border-antique-100 sticky top-24">
          <h3 className="font-serif font-bold text-lg mb-4 text-antique-900">
            Filters
          </h3>

          <div className="space-y-4">
            {/* Search */}
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">
                Search
              </label>
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-3 text-gray-400"
                />
                <input
                  type="text"
                  placeholder="Find an antique..."
                  className="w-full pl-9 pr-3 py-2 bg-antique-50 border border-antique-200 rounded-lg text-sm focus:ring-1 focus:ring-antique-500 outline-none"
                  value={filters.search}
                  onChange={(e) =>
                    setFilters({ ...filters, name: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Category */}
            <Category
              onChange={(category) => {
                setFilters({ ...filters, category: category });
              }}
            />

            {/* Cities */}
            <CityAutocomplete
              onChange={(cityId) => {
                console.log("setFilters", cityId);
                setFilters({ ...filters, cityId });
              }}
            />

            {/* Price Range */}
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">
                Price Range
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  className="w-full p-2 bg-antique-50 border border-antique-200 rounded-lg text-sm outline-none"
                  value={filters.minPrice}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      minPrice: e.target.value ? Number(e.target.value) : "",
                    })
                  }
                />
                <input
                  type="number"
                  placeholder="Max"
                  className="w-full p-2 bg-antique-50 border border-antique-200 rounded-lg text-sm outline-none"
                  value={filters.maxPrice}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      maxPrice: e.target.value ? Number(e.target.value) : "",
                    })
                  }
                />
              </div>
            </div>

            {/* Sort */}
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">
                Sort By
              </label>
              <div className="relative">
                <ArrowUpDown
                  size={16}
                  className="absolute left-3 top-3 text-gray-400"
                />
                <select
                  className="w-full pl-9 pr-3 py-2 bg-antique-50 border border-antique-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-antique-500"
                  value={filters.sortBy}
                  onChange={(e) =>
                    setFilters({ ...filters, sortBy: e.target.value as any })
                  }
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="name_asc">Name: A-Z</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
