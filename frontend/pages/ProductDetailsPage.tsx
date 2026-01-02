import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Product } from "@/types/product.type";
import { useProductApi } from "@/api/productApi";
import { useUserApi } from "@/api/userApi";
import { UserDTO } from "@/types/user.type";
import { useFilesApi } from "@/api/filesApi";
import { getCategories, getCategoryColor } from "@/utils/categories.utils";
import { useAppContext } from "@/context/AppContext";

export const ProductDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  console.log("ProductDetailsPage", id);
  const { getProductById } = useProductApi();
  const { getUserByProductId } = useUserApi();
  const { getImageUrl } = useFilesApi();
  const [product, setProduct] = useState<Product | null>(null);
  const [seller, setSeller] = useState<UserDTO | null>(null);
  const { cities } = useAppContext();

  useEffect(() => {
    if (!id) return;

    if (!product) getProductById(id).then(setProduct).catch(console.error);

    if (!seller) getUserByProductId(id).then(setSeller).catch(console.error);
  }, [id]);

  if (!product) return <p>Loading product...</p>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* 🔹 Bouton Retour */}
      <Link
        to={`/`}
        className="text-sm font-medium text-antique-700 hover:text-antique-900 flex items-center gap-1"
      >
        &larr; Back
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-6 rounded-xl shadow-sm">
        {/* Image */}
        <div className="h-[400px] border rounded-lg overflow-hidden">
          <img
            src={getImageUrl(product.imageUrl)}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Infos produit */}
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl font-semibold">{product.name}</h1>
          <div className="flex gap-2">
            <div className="px-2 py-1 bg-gray-100 rounded-md text-xs font-medium">
              {cities.find((el) => el.id === product.cityId)?.name}
            </div>

            <span
              className="px-2 py-1 rounded-md text-xs font-medium"
              style={getCategoryColor(product.category)}
            >
              {getCategories().find((el) => el.key === product.category)?.value}
            </span>
          </div>
          <p className="text-xl font-bold text-primary">
            {product.price.toLocaleString()} MAD
          </p>

          <div className="text-sm text-gray-500">
            <p>
              Published on {new Date(product.createdAt).toLocaleDateString()}
            </p>
          </div>

          <p className="text-gray-700">{product.description}</p>

          {/* Vendeur */}
          {seller && (
            <div className="mt-6 p-4 border rounded-lg bg-gray-50">
              <p className="text-sm text-gray-500 mb-1">Seller information</p>

              <p className="font-semibold">{seller.fullName}</p>

              <a
                href={`tel:${seller.phone}`}
                className="text-blue-600 font-semibold hover:underline"
              >
                📞 {seller.phone}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
