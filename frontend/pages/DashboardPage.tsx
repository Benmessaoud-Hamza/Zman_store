import React, { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Search } from "lucide-react";
import { Product } from "@/types/product.type";
import { ProductForm } from "@/components/product/ProductForm";
import { useProductApi } from "@/api/productApi";
import { getCategoryColor } from "@/utils/categories.utils";

export const DashboardPage: React.FC = () => {
  const {
    getProductsByUser,
    deleteProduct,
    createProduct,
    updateProduct,
    loading,
  } = useProductApi();

  const [products, setProducts] = useState<Product[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Charger les produits au montage
  useEffect(() => {
    getProductsByUser(searchTerm)
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, [getProductsByUser, searchTerm]);

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this treasure?")) {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const onProductFormChange = () => {
    getProductsByUser(searchTerm)
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
    setIsModalOpen(false);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleCreate = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleFormSubmit = async (data: Product) => {
    if (editingProduct) {
      const updated = await updateProduct(editingProduct.id, data);
      setProducts((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );
    } else {
      const newProduct = await createProduct(data);
      setProducts((prev) => [newProduct, ...prev]);
    }
    setIsModalOpen(false);
  };

  const TableSpinner = () => (
    <div className="flex justify-center items-center py-10">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-antique-600" />
    </div>
  );

  return (
    <div className="bg-white rounded-xl shadow-lg border border-antique-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-antique-50/50">
        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900">
            Inventory Management
          </h2>
          <p className="text-gray-500 text-sm">
            Manage your catalog of antiques.
          </p>
        </div>
        <button
          onClick={handleCreate}
          className="bg-antique-700 hover:bg-antique-800 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 transition shadow-sm font-medium"
        >
          <Plus size={18} /> Add New Item
        </button>
      </div>

      <div className="p-4 border-b border-gray-100 bg-white">
        <div className="relative max-w-md">
          <Search size={16} className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search inventory..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-antique-500 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
              <th className="p-4 font-semibold">Product</th>
              <th className="p-4 font-semibold">Category</th>
              <th className="p-4 font-semibold">Price</th>
              <th className="p-4 font-semibold">Last Updated</th>
              <th className="p-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {/* LOADING */}
            {loading &&
              [...Array(5)].map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td colSpan={5} className="p-4">
                    <div className="h-4 bg-gray-200 rounded w-full" />
                  </td>
                </tr>
              ))}

            {/* DATA */}
            {!loading &&
              products.map((product) => (
                <tr
                  key={product.id}
                  className="hover:bg-antique-50/30 transition"
                >
                  <td className="p-4">
                    <div className="font-medium text-gray-900">
                      {product.name}
                    </div>
                    <div className="text-xs text-gray-500 truncate max-w-[200px]">
                      {product.description}
                    </div>
                  </td>
                  <td className="p-4 text-sm text-gray-600">
                    <span
                      className="px-2 py-1 bg-gray-100 rounded-md text-xs font-medium"
                      style={getCategoryColor(product.category)}
                    >
                      {product.category}
                    </span>
                  </td>
                  <td className="p-4 text-sm font-bold text-antique-800">
                    {product.price.toLocaleString()} MAD
                  </td>
                  <td className="p-4 text-sm text-gray-500">
                    {new Date(product.updatedAt).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-full transition"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            {!loading && products.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-500">
                  No products found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <ProductForm
        isOpen={isModalOpen}
        onClose={onProductFormChange}
        onSubmit={handleFormSubmit}
        initialData={editingProduct}
      />
    </div>
  );
};
