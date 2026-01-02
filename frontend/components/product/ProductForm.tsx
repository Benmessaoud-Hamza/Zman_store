import React, { useState, useEffect } from "react";
import { Bot, Loader, X } from "lucide-react";
import CityAutocomplete from "../city/CityAutocomplete";
import { getCategories } from "@/utils/categories.utils";
import { Product } from "@/types/product.type";
import { useProductApi } from "@/api/productApi";
import { Category } from "../category/Category";
import { useFilesApi } from "@/api/filesApi";
import {
  generateProductDescription,
  generateProductTitle,
  isIAConfigured,
} from "@/api/geminiApi";
import ApiKeyModal from "../gemini/ApiKeyModal";
import { useAppContext } from "@/context/AppContext";

interface ProductFormProps {
  isOpen: boolean;
  onClose: (changed: boolean) => void;
  initialData?: Product | null;
  userId: string;
}

export const ProductForm: React.FC<ProductFormProps> = ({
  isOpen,
  onClose,
  initialData,
}) => {
  const { cities } = useAppContext();
  console.log("cities", cities);
  const categories = getCategories();
  const { createProduct, updateProduct } = useProductApi();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: categories[0].key,
    customCategory: "",
    description: "",
    cityId: "",
    imageUrl: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const { getImageUrl } = useFilesApi();
  const [isLoadingDescriptionIA, setIsLoadingDescriptionIA] = useState(false);
  const [isLoadingTitileIA, setIsLoadingTitleIA] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [iaLastMode, setIaLastMode] = useState(null);

  const handleSaveApiKey = (saved: boolean) => {
    if (saved) {
      switch (iaLastMode) {
        case "title":
          handleAITitle();
          break;
        case "descirption":
          handleAIDescription();
          break;
      }
    }
    setIaLastMode(undefined);
    setIsModalOpen(false);
  };

  const handleAIDescription = () => {
    if (!isIAConfigured()) {
      setIaLastMode("descirption");
      return setIsModalOpen(true);
    }

    const category = categories.find((el) => el.key === formData.category);
    setIsLoadingDescriptionIA(true);
    const features = [];
    if (formData.price) {
      features.push(`"Price [${formData.price}]"`);
    }

    if (formData.cityId) {
      const cityName = cities.find((el) => el.id === formData.cityId).name;

      features.push(
        `"Indicate If you are near ${cityName}, don't hesitate to contact me..." or similar`
      );
    }

    generateProductDescription(
      formData.name,
      category?.value ?? "UNKOWN",
      features
    )
      ?.then((result) => {
        setIsLoadingDescriptionIA(false);
        setFormData({ ...formData, description: result });
      })
      .catch((err) => {
        setIsLoadingDescriptionIA(false);
        console.error(err);
      });
  };

  const handleAITitle = () => {
    if (!isIAConfigured()) {
      setIaLastMode("title");
      return setIsModalOpen(true);
    }

    const category = categories.find((el) => el.key === formData.category);
    setIsLoadingTitleIA(true);
    generateProductTitle(formData.name, category?.value ?? "UNKOWN", [])
      ?.then((result) => {
        setIsLoadingTitleIA(false);
        setFormData({ ...formData, name: result });
      })
      .catch((err) => {
        setIsLoadingTitleIA(false);
        console.error(err);
      });
  };

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        price: initialData.price.toString(),
        category: initialData.category,
        description: initialData.description,
        cityId: initialData.cityId || "",
        imageUrl: initialData.imageUrl || "",
      });
      setPreview(getImageUrl(initialData.imageUrl));
    } else {
      setFormData({
        name: "",
        price: "",
        category: categories[0],
        customCategory: "",
        description: "",
        cityId: "",
        imageUrl: "",
      });
      setPreview("");
      setFile(null);
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(selectedFile);
    } else {
      setPreview("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price) {
      setError("Name and Price are required.");
      return;
    }

    const finalCategory =
      formData.category === "Other" && formData.customCategory
        ? formData.customCategory
        : formData.category;

    const dto = {
      name: formData.name,
      price: parseFloat(formData.price),
      category: finalCategory,
      description: formData.description,
      cityId: formData.cityId,
    };

    try {
      setIsSubmitting(true);
      if (initialData) {
        // update
        await updateProduct(initialData.id, dto, file || undefined);
      } else {
        // create
        await createProduct(dto, file || undefined);
      }
      onClose(true);
    } catch (err) {
      setError("Failed to submit product. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-xl font-serif font-bold text-gray-800">
            {initialData ? "Edit Product" : "New Antique"}
          </h2>
          <button
            onClick={() => onClose(false)}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100">
              {error}
            </div>
          )}

          {/* Name */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Product Name *
              </label>
              {isLoadingTitileIA ? (
                <Loader className="animate-spin text-blue-500" size={24} />
              ) : (
                <div
                  onClick={
                    formData.name && formData.name.length > 2
                      ? handleAITitle
                      : undefined
                  }
                  className={`flex items-center text-sm ${
                    formData.name && formData.name.length > 2
                      ? "text-blue-600 cursor-pointer hover:underline"
                      : "text-gray-400 cursor-not-allowed"
                  }`}
                >
                  <Bot className="h-4 w-4 mr-1" />
                  Optimize
                </div>
              )}
            </div>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-antique-500 focus:border-antique-500 outline-none transition"
            />
          </div>

          {/* Price + Category */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price (MAD) *
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-antique-500 focus:border-antique-500 outline-none transition"
              />
            </div>

            {/* Category */}
            <Category
              onChange={(category) => {
                setFormData({ ...formData, category: category });
              }}
            />
          </div>

          {/* City */}
          <CityAutocomplete
            selected={initialData?.cityId}
            onChange={(cityId) => setFormData({ ...formData, cityId })}
          />

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Image
            </label>
            <input type="file" accept="image/*" onChange={handleFileChange} />
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-2 w-40 h-40 object-cover rounded-lg border"
              />
            )}
          </div>

          {/* Description */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-sm font-medium text-gray-700">
                Description
              </label>
              {isLoadingDescriptionIA ? (
                <Loader className="animate-spin text-blue-500" size={24} />
              ) : (
                <div
                  onClick={
                    formData.name && formData.name.length > 2
                      ? handleAIDescription
                      : undefined
                  }
                  className={`flex items-center text-sm ${
                    formData.name && formData.name.length > 2
                      ? "text-blue-600 cursor-pointer hover:underline"
                      : "text-gray-400 cursor-not-allowed"
                  }`}
                >
                  <Bot className="h-4 w-4 mr-1" />
                  Generate
                </div>
              )}
            </div>
            <textarea
              rows={4}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-antique-500 focus:border-antique-500 outline-none transition resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => onClose(false)}
              className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 bg-antique-600 text-white font-medium rounded-lg hover:bg-antique-700 transition shadow-md"
            >
              {isSubmitting
                ? "Submitting..."
                : initialData
                ? "Update Product"
                : "Create Listing"}
            </button>
          </div>
        </form>

        {isModalOpen && <ApiKeyModal onSave={handleSaveApiKey} />}
      </div>
    </div>
  );
};
