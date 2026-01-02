import React, { useState, useMemo, useEffect } from "react";
import { ProductFilters } from "@/types/filter.type";
import { SidebarFilters } from "@/components/SidebarFilters";
import { ProductCard } from "@/components/product/ProductCard";
import { useProductApi } from "@/api/productApi";
import { Product } from "@/types/product.type";

export const ProductListingPage: React.FC = () => {
  const { getAllProducts, loading, error } = useProductApi();
  const [products, setProducts] = useState<Product[]>([]);
  const [filters, setFilters] = useState<ProductFilters>({
    name: undefined,
    category: undefined,
    minPrice: undefined,
    maxPrice: undefined,
    sortBy: undefined,
  });
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Charger les produits depuis le backend
  useEffect(() => {
    getAllProducts(filters)
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, [getAllProducts, filters]);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <SidebarFilters
        filters={filters}
        setFilters={setFilters}
        showMobile={showFiltersMobile}
        toggleMobile={() => setShowFiltersMobile(!showFiltersMobile)}
      />

      <div className="flex-grow">
        {loading && <p>Loading products...</p>}
        {error && <p className="text-red-500">{error}</p>}

        <div className="mb-4 flex justify-between items-center">
          <p className="text-sm text-gray-500">
            Showing {products.length} items
          </p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
            <p className="text-gray-500">
              No products found. Try adjusting your filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
