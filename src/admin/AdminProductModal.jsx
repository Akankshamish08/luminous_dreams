import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, Sparkles, Image as ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast';

export const AdminProductModal = ({ isOpen, onClose, onSave, productToEdit }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: 'candles',
    subCategory: 'scented',
    price: '',
    discountPrice: '',
    stock: '',
    rating: 5.0,
    reviewCount: 0,
    description: '',
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    images: [''],
    scents: '',
    colors: ''
  });

  useEffect(() => {
    if (productToEdit) {
      setFormData({
        ...productToEdit,
        price: productToEdit.price || '',
        discountPrice: productToEdit.discountPrice || '',
        stock: productToEdit.stock || '',
        images: productToEdit.images && productToEdit.images.length > 0 ? productToEdit.images : [''],
        scents: productToEdit.scents ? productToEdit.scents.join(', ') : '',
        colors: productToEdit.colors ? productToEdit.colors.join(', ') : ''
      });
    } else {
      setFormData({
        name: '',
        category: 'candles',
        subCategory: 'scented',
        price: '',
        discountPrice: '',
        stock: '20',
        rating: 5.0,
        reviewCount: 0,
        description: '',
        isFeatured: false,
        isBestSeller: false,
        isNewArrival: true,
        images: ['https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80'],
        scents: 'Dark Amber, Cedarwood',
        colors: ''
      });
    }
  }, [productToEdit, isOpen]);

  if (!isOpen) return null;

  const handleImageChange = (index, value) => {
    const updated = [...formData.images];
    updated[index] = value;
    setFormData({ ...formData, images: updated });
  };

  const addImageField = () => {
    setFormData({ ...formData, images: [...formData.images, ''] });
  };

  const removeImageField = (index) => {
    if (formData.images.length <= 1) return;
    const updated = formData.images.filter((_, i) => i !== index);
    setFormData({ ...formData, images: updated });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) {
      toast.error('Please enter product name and price.');
      return;
    }

    const payload = {
      ...formData,
      price: Number(formData.price),
      discountPrice: formData.discountPrice ? Number(formData.discountPrice) : null,
      stock: Number(formData.stock) || 0,
      images: formData.images.filter(img => img.trim() !== ''),
      scents: formData.scents ? formData.scents.split(',').map(s => s.trim()).filter(Boolean) : [],
      colors: formData.colors ? formData.colors.split(',').map(c => c.trim()).filter(Boolean) : []
    };

    onSave(payload);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-luxury-950/70 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl border border-luxury-200 w-full max-w-3xl my-8 overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-luxury-100">
          <div>
            <h3 className="font-serif text-2xl text-luxury-950 font-medium">
              {productToEdit ? 'Edit Product Creation' : 'Add New Luxury Creation'}
            </h3>
            <p className="text-xs text-luxury-500 font-light mt-0.5">
              Specify pricing, stock, imagery, and artisan descriptors
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-luxury-400 hover:text-luxury-700 hover:bg-luxury-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* Name & Categories */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                Product Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                placeholder="e.g. Amber Noir Hand-Poured Soy Candle"
                className="w-full text-xs p-3 rounded-xl border border-luxury-300 focus:outline-none focus:border-luxury-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    category: e.target.value,
                    subCategory: e.target.value === 'candles' ? 'scented' : 'tote'
                  })}
                  className="w-full text-xs p-3 rounded-xl border border-luxury-300 focus:outline-none focus:border-luxury-600 cursor-pointer"
                >
                  <option value="candles">Candles</option>
                  <option value="handbags">Handbags</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                  Sub-Category *
                </label>
                <select
                  value={formData.subCategory}
                  onChange={(e) => setFormData({ ...formData, subCategory: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-luxury-300 focus:outline-none focus:border-luxury-600 cursor-pointer"
                >
                  {formData.category === 'candles' ? (
                    <>
                      <option value="scented">Scented Candles</option>
                      <option value="decorative">Decorative Candles</option>
                      <option value="gift">Gift Candles</option>
                      <option value="luxury">Luxury Candles</option>
                    </>
                  ) : (
                    <>
                      <option value="tote">Tote Bags</option>
                      <option value="shoulder">Shoulder Bags</option>
                      <option value="sling">Sling Bags</option>
                      <option value="party">Party Handbags</option>
                    </>
                  )}
                </select>
              </div>
            </div>
          </div>

          {/* Pricing & Stock */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                Regular Price (INR) *
              </label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
                placeholder="2499"
                className="w-full text-xs p-3 rounded-xl border border-luxury-300 focus:outline-none focus:border-luxury-600"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                Discount Price (Optional)
              </label>
              <input
                type="number"
                value={formData.discountPrice}
                onChange={(e) => setFormData({ ...formData, discountPrice: e.target.value })}
                placeholder="1999"
                className="w-full text-xs p-3 rounded-xl border border-luxury-300 focus:outline-none focus:border-luxury-600"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                Stock Quantity *
              </label>
              <input
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                required
                placeholder="25"
                className="w-full text-xs p-3 rounded-xl border border-luxury-300 focus:outline-none focus:border-luxury-600"
              />
            </div>
          </div>

          {/* Product Description */}
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
              Artisan Description *
            </label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              placeholder="Describe the materials, sensory profile, burn notes or leather tanning..."
              className="w-full text-xs p-3 rounded-xl border border-luxury-300 focus:outline-none focus:border-luxury-600"
            />
          </div>

          {/* Category-Specific attributes */}
          {formData.category === 'candles' ? (
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                Fragrance Notes (comma separated)
              </label>
              <input
                type="text"
                value={formData.scents}
                onChange={(e) => setFormData({ ...formData, scents: e.target.value })}
                placeholder="e.g. Dark Amber, Madagascar Vanilla, Cedarwood"
                className="w-full text-xs p-3 rounded-xl border border-luxury-300 focus:outline-none focus:border-luxury-600"
              />
            </div>
          ) : (
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                Color Options (comma separated)
              </label>
              <input
                type="text"
                value={formData.colors}
                onChange={(e) => setFormData({ ...formData, colors: e.target.value })}
                placeholder="e.g. Biscuit Cream, Onyx Black, Toffee Brown"
                className="w-full text-xs p-3 rounded-xl border border-luxury-300 focus:outline-none focus:border-luxury-600"
              />
            </div>
          )}

          {/* Multiple Image URLs */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs uppercase tracking-wider font-semibold text-luxury-700">
                Product Image URLs (Unsplash / Cloud Storage / CDN)
              </label>
              <button
                type="button"
                onClick={addImageField}
                className="text-xs text-luxury-600 hover:text-luxury-900 font-medium flex items-center gap-1"
              >
                <Plus size={14} /> Add Another Image
              </button>
            </div>
            
            <div className="space-y-2">
              {formData.images.map((url, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <ImageIcon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-luxury-400" />
                    <input
                      type="url"
                      value={url}
                      onChange={(e) => handleImageChange(idx, e.target.value)}
                      placeholder="https://images.unsplash.com/photo-..."
                      className="w-full text-xs pl-9 pr-3 py-2.5 rounded-xl border border-luxury-300 focus:outline-none focus:border-luxury-600"
                    />
                  </div>
                  {formData.images.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeImageField(idx)}
                      className="p-2 text-luxury-400 hover:text-rose-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Badges / Visibility Toggles */}
          <div className="pt-2 border-t border-luxury-100 flex flex-wrap gap-6 text-xs text-luxury-700">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isBestSeller}
                onChange={(e) => setFormData({ ...formData, isBestSeller: e.target.checked })}
                className="rounded accent-luxury-900"
              />
              <span>Mark as Best Seller</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isFeatured}
                onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                className="rounded accent-luxury-900"
              />
              <span>Feature on Homepage</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isNewArrival}
                onChange={(e) => setFormData({ ...formData, isNewArrival: e.target.checked })}
                className="rounded accent-luxury-900"
              />
              <span>Tag as New Arrival</span>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t border-luxury-100">
            <button
              type="button"
              onClick={onClose}
              className="text-xs px-4 py-3 rounded-xl border border-luxury-300 text-luxury-700 hover:bg-luxury-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-luxury rounded-xl text-xs py-3 px-6"
            >
              {productToEdit ? 'Save Changes' : 'Create Product'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
