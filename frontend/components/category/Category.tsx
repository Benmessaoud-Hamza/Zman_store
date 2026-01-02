import { getCategories } from "@/utils/categories.utils";
import { useState } from "react";

export const Category = ({ onChange, required = false }) => {
  const categories = getCategories();
  const [category, setCategory] = useState("");
  console.log("categories", categories);
  const handleChange = (value) => {
    setCategory(value);
    onChange(value);
  };

  return (
    <div>
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">
        Category
      </label>
      <select
        className="w-full p-2 bg-antique-50 border border-antique-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-antique-500"
        value={category}
        onChange={(e) => handleChange(e.target.value)}
      >
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c.key} value={c.key}>
            {c.value}
          </option>
        ))}
      </select>
    </div>
  );
};
