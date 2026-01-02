import { useState, useCallback } from "react";
import {
  Product,
  CreateProductDTO,
  UpdateProductDTO,
} from "@/types/product.type";
import { reactApi } from "./request";
import { ProductFilters } from "@/types/filter.type";

export const useProductApi = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Récupère tous les produits
   */
  const getAllProducts = useCallback(
    async (filters?: ProductFilters): Promise<Product[]> => {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams();

        if (filters) {
          Object.keys(filters).forEach((key) => {
            if (filters[key]) {
              params.append(key, filters[key] + "");
            }
          });
        }

        const query = params.toString();
        const url = query ? `/products/public?${query}` : `/products/public`;

        const response = await reactApi.get<Product[]>(url);
        return response;
      } catch (err: any) {
        setError(err.response?.data || err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  ) as (filters?: ProductFilters) => Promise<Product[]>;

  const getProductById = useCallback(
    async (productId: string): Promise<Product> => {
      setLoading(true);
      setError(null);

      try {
        const response = await reactApi.get<Product>(`/products/${productId}`);
        return response;
      } catch (err: any) {
        setError(err.response?.data || err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Crée un produit
   */
  const createProduct = useCallback(
    async (dto: CreateProductDTO, file?: File): Promise<Product> => {
      setLoading(true);
      setError(null);
      try {
        const formData = new FormData();

        Object.keys(dto).forEach((key) => {
          formData.append(key, dto[key] + "");
        });

        if (file) {
          formData.append("file", file);
        }

        const response = await reactApi.post<Product>(`/products`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        return response;
      } catch (err: any) {
        setError(err.response?.data || err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Met à jour un produit
   */
  const updateProduct = useCallback(
    async (
      productId: string,
      dto: UpdateProductDTO,
      file?: File
    ): Promise<Product> => {
      setLoading(true);
      setError(null);
      try {
        const formData = new FormData();

        Object.keys(dto).forEach((key) => {
          formData.append(key, dto[key] + "");
        });

        if (file) {
          formData.append("file", file);
        }

        const data = await reactApi.put<Product>(
          `/products/${productId}`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );

        return data;
      } catch (err: any) {
        setError(err.response?.data || err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Supprime un produit
   */
  const deleteProduct = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await reactApi.delete(`/products/${id}`);
    } catch (err: any) {
      setError(err.response?.data || err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Récupère tous les produits d'un utilisateur
   */
  const getProductsByUser = useCallback(
    async (name: string): Promise<Product[]> => {
      setLoading(true);
      setError(null);
      try {
        const products = await reactApi.get<Product[]>(
          `/products/self${name ? "?name=" + name : ""}`
        );
        return products;
      } catch (err: any) {
        setError(err.response?.data || err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return {
    loading,
    error,
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    getProductsByUser,
  };
};
