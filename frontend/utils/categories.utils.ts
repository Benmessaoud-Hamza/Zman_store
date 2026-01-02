import { ProductCategory } from "@/types/product.type";
import { hashString } from "./strings.utils";

export const getCategories = () =>
  Object.keys(ProductCategory)
    .map((key) => ({ key, value: ProductCategory[key] }))
    .sort((a, b) => a.value.localeCompare(b.value));

export const getCategoryColor = (category: ProductCategory, opacity = 1) => {
  const hash = hashString(category);
  const hue = hash % 360;

  return {
    backgroundColor: `hsl(${hue}, 65%, 45%, ${opacity})`,
    color: "white",
  };
};
