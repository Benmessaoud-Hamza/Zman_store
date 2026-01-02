import React from "react";
import { Eye } from "lucide-react";
import { Product } from "@/types/product.type";
import { useFilesApi } from "@/api/filesApi";
import classes from "./product.module.scss";
import { getCategories, getCategoryColor } from "@/utils/categories.utils";
import { Link } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { getImageUrl } = useFilesApi();
  const { cities } = useAppContext();
  return (
    <div className="bg-white rounded-xl shadow-sm border border-antique-100 overflow-hidden hover:shadow-md transition group flex flex-col">
      <div className="h-48 overflow-hidden relative bg-gray-100">
        <img
          src={getImageUrl(product.imageUrl)}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-antique-900 shadow-sm">
          {cities.find((el) => el.id === product.cityId).name}
        </div>
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-antique-900 shadow-sm">
          {product.price.toLocaleString()} MAD
        </div>
        <div
          className="absolute top-10 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-antique-900 shadow-sm"
          style={getCategoryColor(product.category, 0.7)}
        >
          {getCategories().find((el) => el.key === product.category).value}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-serif text-lg font-bold text-gray-900 mb-2 leading-tight line-clamp-2">
          {product.name}
        </h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-3 flex-grow">
          {product.description}
        </p>
        <div className="flex justify-between items-center pt-3 border-t border-gray-100 mt-auto">
          <span className="text-xs text-gray-400">
            {new Date(product.createdAt).toLocaleDateString()}
          </span>
          {/* 🔹 Lien vers ProductDetailsPage */}
          <Link
            to={`/products/${product.id}`}
            className="text-sm font-medium text-antique-700 hover:text-antique-900 flex items-center gap-1"
          >
            Details <Eye size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};
