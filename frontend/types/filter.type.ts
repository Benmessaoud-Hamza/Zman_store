export type ProductFilters = {
  name?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  cityId?: number;
  sortBy?: "newest" | "oldest" | "price_asc" | "price_desc" | "name_asc";
};
