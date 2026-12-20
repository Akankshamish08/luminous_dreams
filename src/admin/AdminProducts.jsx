import React, { useState, useMemo } from 'react';
import { 
  Package, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  ExternalLink, 
  Sparkles,
  ArrowUpDown,
  Filter,
  Check
} from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { AdminProductModal } from './AdminProductModal';
import { formatCurrency } from '../utils/formatters';
import toast from 'react-hot-toast';

export const AdminProducts = () => {
  const { products, addProduct, editProduct, removeProduct } = useProducts();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }
      if (searchTerm.trim() !== '') {
        const q = searchTerm.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subCategory?.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [products, selectedCategory, searchTerm]);

  const handleOpenAddModal = () => {
    setProductToEdit(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (prod) => {
    setProductToEdit(prod);
    setIsModalOpen(true);
  };

  const handleSaveProduct = async (productData) => {
    try {
      if (productToEdit) {
        await editProduct(productToEdit.id, productData);
      } else {
        await addProduct(productData);
      }
      setIsModalOpen(false);
      setProductToEdit(null);
    } catch (e) {
      console.error(e);
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you wish to delete "${name}"?`)) {
      await removeProduct(id);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-luxury-200 gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-luxury-500 block mb-1">
            Catalog Management
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-luxury-950 font-normal">
            Products ({products.length})
          </h1>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="btn-luxury rounded-xl text-xs py-3 px-5 flex items-center gap-2 shadow-sm self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-luxury-200 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`text-xs uppercase tracking-wider font-semibold px-4 py-2 rounded-xl transition-all ${
              selectedCategory === 'all'
                ? 'bg-luxury-900 text-white shadow-sm'
                : 'bg-luxury-50 text-luxury-700 hover:bg-luxury-100'
            }`}
          >
            All ({products.length})
          </button>
          <button
            onClick={() => setSelectedCategory('candles')}
            className={`text-xs uppercase tracking-wider font-semibold px-4 py-2 rounded-xl transition-all ${
              selectedCategory === 'candles'
                ? 'bg-luxury-900 text-white shadow-sm'
                : 'bg-luxury-50 text-luxury-700 hover:bg-luxury-100'
            }`}
          >
            Candles ({products.filter(p => p.category === 'candles').length})
          </button>
          <button
            onClick={() => setSelectedCategory('handbags')}
            className={`text-xs uppercase tracking-wider font-semibold px-4 py-2 rounded-xl transition-all ${
              selectedCategory === 'handbags'
                ? 'bg-luxury-900 text-white shadow-sm'
                : 'bg-luxury-50 text-luxury-700 hover:bg-luxury-100'
            }`}
          >
            Handbags ({products.filter(p => p.category === 'handbags').length})
          </button>
        </div>

        {/* Search Input */}
        <div className="relative sm:w-64">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-luxury-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search products by title..."
            className="w-full text-xs pl-9 pr-3 py-2 rounded-xl border border-luxury-200 bg-luxury-50 focus:outline-none focus:border-luxury-600 font-sans"
          />
        </div>

      </div>

      {/* Products Table */}
      <div className="bg-white rounded-3xl border border-luxury-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left text-xs min-w-[650px]">
            <thead>
              <tr className="bg-luxury-50/80 border-b border-luxury-200 text-luxury-500 uppercase tracking-wider text-[10px]">
                <th className="py-4 px-6 font-semibold">Product</th>
                <th className="py-4 px-4 font-semibold">Category</th>
                <th className="py-4 px-4 font-semibold">Price</th>
                <th className="py-4 px-4 font-semibold">Stock</th>
                <th className="py-4 px-4 font-semibold">Badges</th>
                <th className="py-4 px-6 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-luxury-100">
              {filteredProducts.map((prod) => (
                <tr key={prod.id} className="hover:bg-luxury-50/50 transition-colors">
                  
                  {/* Image & Title */}
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img
                        src={prod.images?.[0] || 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=200&q=80'}
                        alt={prod.name}
                        className="w-12 h-14 object-cover rounded-xl bg-luxury-100 shrink-0 border border-luxury-200"
                      />
                      <div>
                        <h4 className="font-serif text-sm font-semibold text-luxury-900 line-clamp-1">
                          {prod.name}
                        </h4>
                        <p className="text-[10px] text-luxury-400 font-mono mt-0.5">ID: {prod.id}</p>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="py-4 px-4">
                    <span className="capitalize font-medium text-luxury-800">
                      {prod.category}
                    </span>
                    <span className="block text-[10px] text-luxury-500 capitalize">
                      {prod.subCategory}
                    </span>
                  </td>

                  {/* Price & Discount */}
                  <td className="py-4 px-4">
                    <span className="font-semibold text-luxury-900">
                      {formatCurrency(prod.discountPrice || prod.price)}
                    </span>
                    {prod.discountPrice && (
                      <span className="block text-[10px] text-luxury-400 line-through">
                        {formatCurrency(prod.price)}
                      </span>
                    )}
                  </td>

                  {/* Stock Level */}
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium ${
                      prod.stock > 10
                        ? 'bg-emerald-50 text-emerald-800'
                        : prod.stock > 0
                        ? 'bg-amber-50 text-amber-800'
                        : 'bg-rose-50 text-rose-800'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        prod.stock > 10 ? 'bg-emerald-500' : prod.stock > 0 ? 'bg-amber-500' : 'bg-rose-500'
                      }`} />
                      {prod.stock} in stock
                    </span>
                  </td>

                  {/* Badges */}
                  <td className="py-4 px-4">
                    <div className="flex flex-wrap gap-1">
                      {prod.isBestSeller && (
                        <span className="text-[9px] uppercase tracking-wider font-semibold bg-champagne text-luxury-950 px-2 py-0.5 rounded-full">
                          Best Seller
                        </span>
                      )}
                      {prod.isNewArrival && (
                        <span className="text-[9px] uppercase tracking-wider font-semibold bg-luxury-100 text-luxury-800 px-2 py-0.5 rounded-full">
                          New
                        </span>
                      )}
                      {prod.isFeatured && (
                        <span className="text-[9px] uppercase tracking-wider font-semibold bg-luxury-900 text-white px-2 py-0.5 rounded-full">
                          Featured
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenEditModal(prod)}
                        className="p-1.5 rounded-lg text-luxury-600 hover:text-luxury-950 hover:bg-luxury-100 transition-colors"
                        title="Edit product"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(prod.id, prod.name)}
                        className="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                        title="Delete product"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      <AdminProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveProduct}
        productToEdit={productToEdit}
      />

    </div>
  );
};

