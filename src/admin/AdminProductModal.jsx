import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Plus,
  Trash2,
  Sparkles,
  Image as ImageIcon,
  IndianRupee,
  Package,
  Star,
  Award,
  Tag,
  ChevronDown,
  AlertCircle,
  Loader2,
  Eye
} from 'lucide-react';
import toast from 'react-hot-toast';
import { formatCurrency } from '../utils/formatters';

const DEFAULT_CANDLE_IMG =
  'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80';
const DEFAULT_BAG_IMG =
  'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80';

const SUB_CATEGORIES = {
  candles: [
    { value: 'scented', label: 'Scented Candles' },
    { value: 'decorative', label: 'Decorative Candles' },
    { value: 'gift', label: 'Gift Candles' },
    { value: 'luxury', label: 'Luxury Candles' },
  ],
  handbags: [
    { value: 'tote', label: 'Tote Bags' },
    { value: 'shoulder', label: 'Shoulder Bags' },
    { value: 'sling', label: 'Sling Bags' },
    { value: 'party', label: 'Party Handbags' },
  ],
};

const toCsv = (val) => (Array.isArray(val) ? val.join(', ') : val || '');

export const AdminProductModal = ({ isOpen, onClose, onSave, productToEdit }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: 'candles',
    subCategory: 'scented',
    price: '',
    discountPrice: '',
    stock: '20',
    rating: 5.0,
    reviewCount: 0,
    description: '',
    badge: '',
    sku: '',
    size: '',
    material: '',
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    images: [''],
    scents: '',
    colors: '',
  });
  const [saving, setSaving] = useState(false);
  const [imgErrors, setImgErrors] = useState({});

  useEffect(() => {
    if (!isOpen) return;
    setImgErrors({});
    setSaving(false);

    if (productToEdit) {
      setFormData({
        ...productToEdit,
        name: productToEdit.name ?? '',
        category: productToEdit.category || 'candles',
        subCategory:
          productToEdit.subCategory ||
          (productToEdit.category === 'handbags' ? 'tote' : 'scented'),
        price: productToEdit.price ?? '',
        discountPrice: productToEdit.discountPrice ?? '',
        stock: productToEdit.stock ?? '',
        description: productToEdit.description ?? '',
        badge: productToEdit.badge ?? '',
        sku: productToEdit.sku ?? '',
        size: productToEdit.size ?? '',
        material: productToEdit.material ?? '',
        isFeatured: Boolean(productToEdit.isFeatured),
        isBestSeller: Boolean(productToEdit.isBestSeller),
        isNewArrival: Boolean(productToEdit.isNewArrival),
        images:
          Array.isArray(productToEdit.images) && productToEdit.images.length > 0
            ? [...productToEdit.images]
            : [''],
        scents: toCsv(productToEdit.scents),
        colors: toCsv(productToEdit.colors),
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
        badge: '',
        sku: '',
        size: 'Medium',
        material: 'Glass, Soy wax',
        isFeatured: false,
        isBestSeller: false,
        isNewArrival: true,
        images: [DEFAULT_CANDLE_IMG],
        scents: 'Dark Amber, Cedarwood',
        colors: '',
      });
    }
  }, [productToEdit, isOpen]);

  // Lock background scroll & close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !saving) onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose, saving]);

  const numericPrice = Number(formData.price);
  const numericDiscount = Number(formData.discountPrice);
  const hasValidDiscount =
    formData.discountPrice !== '' &&
    numericPrice > 0 &&
    numericDiscount > 0 &&
    numericDiscount < numericPrice;
  const discountInvalid =
    formData.discountPrice !== '' &&
    numericPrice > 0 &&
    numericDiscount >= numericPrice;
  const discountPercent = hasValidDiscount
    ? Math.round(((numericPrice - numericDiscount) / numericPrice) * 100)
    : 0;

  const previewImage = useMemo(() => {
    const first = formData.images.find((u) => u && u.trim() !== '');
    if (first) return first.trim();
    return formData.category === 'handbags' ? DEFAULT_BAG_IMG : DEFAULT_CANDLE_IMG;
  }, [formData.images, formData.category]);

  if (!isOpen) return null;

  const handleCategoryChange = (newCat) => {
    const shouldSwapDefaultImg =
      !productToEdit &&
      formData.images.length === 1 &&
      (formData.images[0] === DEFAULT_CANDLE_IMG || formData.images[0] === DEFAULT_BAG_IMG);

    setFormData((prev) => ({
      ...prev,
      category: newCat,
      subCategory: SUB_CATEGORIES[newCat][0].value,
      material: !productToEdit
        ? newCat === 'candles'
          ? 'Glass, Soy wax'
          : 'Fine Leather'
        : prev.material,
      images: shouldSwapDefaultImg
        ? [newCat === 'handbags' ? DEFAULT_BAG_IMG : DEFAULT_CANDLE_IMG]
        : prev.images,
    }));
  };

  const handleImageChange = (index, value) => {
    const updated = [...formData.images];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, images: updated }));
    if (imgErrors[index]) {
      setImgErrors((prev) => {
        const next = { ...prev };
        delete next[index];
        return next;
      });
    }
  };

  const addImageField = () => {
    setFormData((prev) => ({ ...prev, images: [...prev.images, ''] }));
  };

  const removeImageField = (index) => {
    if (formData.images.length <= 1) return;
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
    setImgErrors({});
  };

  const makeCoverImage = (index) => {
    if (index === 0) return;
    const updated = [...formData.images];
    const [picked] = updated.splice(index, 1);
    updated.unshift(picked);
    setFormData((prev) => ({ ...prev, images: updated }));
    setImgErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      toast.error('Please enter a product name.');
      return;
    }
    if (!formData.price || Number(formData.price) <= 0) {
      toast.error('Please enter a valid regular price.');
      return;
    }
    if (discountInvalid) {
      toast.error('Discount price must be lower than regular price.');
      return;
    }

    const cleanedImages = formData.images.map((img) => img.trim()).filter(Boolean);
    if (cleanedImages.length === 0) {
      toast.error('Please add at least one product image URL or path.');
      return;
    }

    const payload = {
      ...formData,
      name: formData.name.trim(),
      description: formData.description.trim(),
      badge: formData.badge.trim(),
      sku: formData.sku.trim(),
      size: formData.size.trim(),
      material: formData.material.trim(),
      price: Number(formData.price),
      discountPrice: formData.discountPrice !== '' ? Number(formData.discountPrice) : null,
      stock: formData.stock !== '' ? Math.max(0, Number(formData.stock)) : 0,
      images: cleanedImages,
      scents: formData.scents
        ? formData.scents.split(',').map((s) => s.trim()).filter(Boolean)
        : [],
      colors: formData.colors
        ? formData.colors.split(',').map((c) => c.trim()).filter(Boolean)
        : [],
    };

    try {
      setSaving(true);
      await onSave(payload);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full text-sm text-luxury-900 placeholder:text-luxury-400 bg-white px-3.5 py-2.5 rounded-xl border border-luxury-200 focus:outline-none focus:border-luxury-600 focus:ring-2 focus:ring-luxury-200/70 transition-all';
  const selectClass =
    'w-full appearance-none text-sm text-luxury-900 bg-white pl-3.5 pr-9 py-2.5 rounded-xl border border-luxury-200 focus:outline-none focus:border-luxury-600 focus:ring-2 focus:ring-luxury-200/70 transition-all cursor-pointer';
  const labelClass =
    'block text-[11px] uppercase tracking-wider font-semibold text-luxury-700 mb-1.5';

  const visibilityOptions = [
    {
      key: 'isNewArrival',
      title: 'New Arrival',
      desc: 'Show "New" tag & list in New Arrivals',
      icon: Sparkles,
    },
    {
      key: 'isBestSeller',
      title: 'Best Seller',
      desc: 'Highlight in Best Sellers section',
      icon: Award,
    },
    {
      key: 'isFeatured',
      title: 'Featured Product',
      desc: 'Showcase on the homepage hero grid',
      icon: Star,
    },
  ];

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-luxury-950/65 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div className="bg-luxury-50 rounded-3xl shadow-2xl border border-luxury-200/90 w-full max-w-5xl max-h-[calc(100vh-1.5rem)] sm:max-h-[90vh] flex flex-col overflow-hidden animate-fade-in">
        
        {/* Pinned Header */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-5 bg-white border-b border-luxury-200/80 shrink-0">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] font-semibold text-luxury-500 mb-1">
              <Sparkles size={12} />
              <span>{productToEdit ? 'Catalog Editor' : 'New Catalog Entry'}</span>
            </div>
            <h3
              id="product-modal-title"
              className="font-serif text-2xl sm:text-3xl text-luxury-950 font-medium leading-tight truncate"
            >
              {productToEdit ? 'Edit Product' : 'Add New Product'}
            </h3>
            <p className="text-xs text-luxury-500 font-light mt-0.5">
              Configure details, pricing, stock, imagery, and storefront visibility.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close dialog"
            className="p-2 rounded-full text-luxury-400 hover:text-luxury-900 hover:bg-luxury-100 transition-colors shrink-0 disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Body */}
        <form
          id="admin-product-form"
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto px-5 sm:px-7 py-6"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Column: Core Fields */}
            <div className="lg:col-span-7 space-y-5">
              
              {/* Section: Basic Information */}
              <div className="bg-white rounded-2xl border border-luxury-200/80 p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-luxury-100">
                  <Package size={15} className="text-luxury-500" />
                  <h4 className="text-xs uppercase tracking-widest font-semibold text-luxury-800">
                    Basic Details
                  </h4>
                </div>

                <div>
                  <label htmlFor="prod-name" className={labelClass}>
                    Product Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="prod-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="e.g. Amber Noir Hand-Poured Soy Candle"
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="prod-category" className={labelClass}>
                      Category <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="prod-category"
                        value={formData.category}
                        onChange={(e) => handleCategoryChange(e.target.value)}
                        className={selectClass}
                      >
                        <option value="candles">Candles</option>
                        <option value="handbags">Handbags</option>
                      </select>
                      <ChevronDown
                        size={16}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-luxury-400 pointer-events-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="prod-subcategory" className={labelClass}>
                      Sub-Category <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="prod-subcategory"
                        value={formData.subCategory}
                        onChange={(e) =>
                          setFormData({ ...formData, subCategory: e.target.value })
                        }
                        className={selectClass}
                      >
                        {SUB_CATEGORIES[formData.category].map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={16}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-luxury-400 pointer-events-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="prod-desc" className={labelClass}>
                    Description <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="prod-desc"
                    rows={3}
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    required
                    placeholder="Describe materials, scent notes, finish, or gifting appeal..."
                    className={`${inputClass} resize-y min-h-[88px] leading-relaxed`}
                  />
                </div>
              </div>

              {/* Section: Pricing & Inventory */}
              <div className="bg-white rounded-2xl border border-luxury-200/80 p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-luxury-100">
                  <div className="flex items-center gap-2">
                    <IndianRupee size={15} className="text-luxury-500" />
                    <h4 className="text-xs uppercase tracking-widest font-semibold text-luxury-800">
                      Pricing & Inventory
                    </h4>
                  </div>
                  {hasValidDiscount && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {discountPercent}% Off
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="prod-price" className={labelClass}>
                      MRP Price <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-luxury-400">
                        ₹
                      </span>
                      <input
                        id="prod-price"
                        type="number"
                        min="1"
                        value={formData.price}
                        onChange={(e) =>
                          setFormData({ ...formData, price: e.target.value })
                        }
                        required
                        placeholder="599"
                        className={`${inputClass} pl-8`}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="prod-discount" className={labelClass}>
                      Sale Price
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-luxury-400">
                        ₹
                      </span>
                      <input
                        id="prod-discount"
                        type="number"
                        min="0"
                        value={formData.discountPrice}
                        onChange={(e) =>
                          setFormData({ ...formData, discountPrice: e.target.value })
                        }
                        placeholder="449"
                        className={`${inputClass} pl-8 ${
                          discountInvalid
                            ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                            : ''
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="prod-stock" className={labelClass}>
                      Stock Qty <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="prod-stock"
                      type="number"
                      min="0"
                      value={formData.stock}
                      onChange={(e) =>
                        setFormData({ ...formData, stock: e.target.value })
                      }
                      required
                      placeholder="25"
                      className={inputClass}
                    />
                  </div>
                </div>

                {discountInvalid && (
                  <p className="flex items-center gap-1.5 text-xs text-rose-600">
                    <AlertCircle size={14} className="shrink-0" />
                    Sale price should be lower than the MRP price.
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label htmlFor="prod-sku" className={labelClass}>
                      SKU Code
                    </label>
                    <input
                      id="prod-sku"
                      type="text"
                      value={formData.sku}
                      onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                      placeholder="e.g. LD-CAT-025"
                      className={`${inputClass} font-mono text-xs py-2.5`}
                    />
                  </div>

                  <div>
                    <label htmlFor="prod-badge" className={labelClass}>
                      Custom Badge
                    </label>
                    <input
                      id="prod-badge"
                      type="text"
                      value={formData.badge}
                      onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                      placeholder="e.g. Festive Pick, Handmade"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* Section: Attributes */}
              <div className="bg-white rounded-2xl border border-luxury-200/80 p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-luxury-100">
                  <Tag size={15} className="text-luxury-500" />
                  <h4 className="text-xs uppercase tracking-widest font-semibold text-luxury-800">
                    {formData.category === 'candles'
                      ? 'Candle Attributes'
                      : 'Handbag Attributes'}
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="prod-size" className={labelClass}>
                      Size
                    </label>
                    <input
                      id="prod-size"
                      type="text"
                      value={formData.size}
                      onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                      placeholder={
                        formData.category === 'candles' ? 'Small / Medium / Large' : 'Regular / Grand'
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="prod-material" className={labelClass}>
                      Material
                    </label>
                    <input
                      id="prod-material"
                      type="text"
                      value={formData.material}
                      onChange={(e) =>
                        setFormData({ ...formData, material: e.target.value })
                      }
                      placeholder={
                        formData.category === 'candles'
                          ? 'Glass, Soy wax'
                          : 'Full-grain Italian leather'
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                {formData.category === 'candles' ? (
                  <div>
                    <label htmlFor="prod-scents" className={labelClass}>
                      Fragrance Notes (comma separated)
                    </label>
                    <input
                      id="prod-scents"
                      type="text"
                      value={formData.scents}
                      onChange={(e) =>
                        setFormData({ ...formData, scents: e.target.value })
                      }
                      placeholder="e.g. Dark Amber, Madagascar Vanilla, Cedarwood"
                      className={inputClass}
                    />
                  </div>
                ) : null}

                <div>
                  <label htmlFor="prod-colors" className={labelClass}>
                    Color Options (comma separated)
                  </label>
                  <input
                    id="prod-colors"
                    type="text"
                    value={formData.colors}
                    onChange={(e) => setFormData({ ...formData, colors: e.target.value })}
                    placeholder={
                      formData.category === 'candles'
                        ? 'e.g. Royal Blue, Ivory, Blush Pink'
                        : 'e.g. Biscuit Cream, Onyx Black, Toffee Brown'
                    }
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Live Preview, Images & Visibility */}
            <div className="lg:col-span-5 space-y-5">
              
              {/* Live Preview Card */}
              <div className="bg-white rounded-2xl border border-luxury-200/80 p-5 shadow-sm space-y-3">
                <div className="flex items-center gap-2 pb-2 border-b border-luxury-100">
                  <Eye size={15} className="text-luxury-500" />
                  <h4 className="text-xs uppercase tracking-widest font-semibold text-luxury-800">
                    Storefront Preview
                  </h4>
                </div>

                <div className="rounded-2xl overflow-hidden border border-luxury-100 bg-luxury-50/60">
                  <div className="relative aspect-[4/3] bg-luxury-100 overflow-hidden">
                    <img
                      src={previewImage}
                      alt={formData.name || 'Product preview'}
                      onError={(e) => {
                        e.currentTarget.src =
                          formData.category === 'handbags'
                            ? DEFAULT_BAG_IMG
                            : DEFAULT_CANDLE_IMG;
                      }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {hasValidDiscount && (
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-luxury-900 text-white shadow-sm">
                          -{discountPercent}%
                        </span>
                      )}
                      {(formData.badge || formData.isBestSeller || formData.isNewArrival) && (
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/95 text-luxury-900 shadow-sm border border-luxury-200">
                          {formData.badge || (formData.isBestSeller ? 'Best Seller' : 'New')}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-luxury-500 font-semibold capitalize">
                      {formData.category} · {formData.subCategory}
                    </p>
                    <h5 className="font-serif text-lg text-luxury-950 font-medium leading-snug mt-0.5 line-clamp-1">
                      {formData.name || 'Your Product Name'}
                    </h5>
                    <div className="flex items-baseline gap-2 mt-1.5">
                      <span className="text-sm font-semibold text-luxury-900">
                        {formatCurrency(
                          hasValidDiscount ? numericDiscount : numericPrice || 0
                        )}
                      </span>
                      {hasValidDiscount && (
                        <span className="text-xs text-luxury-400 line-through">
                          {formatCurrency(numericPrice)}
                        </span>
                      )}
                      <span className="ml-auto text-[11px] text-luxury-500">
                        {formData.stock !== '' ? `${formData.stock} in stock` : '—'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section: Product Images */}
              <div className="bg-white rounded-2xl border border-luxury-200/80 p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-luxury-100">
                  <div className="flex items-center gap-2">
                    <ImageIcon size={15} className="text-luxury-500" />
                    <h4 className="text-xs uppercase tracking-widest font-semibold text-luxury-800">
                      Product Images
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={addImageField}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-luxury-700 hover:text-luxury-950 px-2.5 py-1 rounded-lg bg-luxury-100 hover:bg-luxury-200 transition-colors"
                  >
                    <Plus size={13} /> Add
                  </button>
                </div>

                <p className="text-[11px] text-luxury-500 leading-relaxed">
                  Paste full <span className="font-mono">https://</span> URLs or local paths like{' '}
                  <span className="font-mono">/products/name.jpg</span>. The first image is used as the cover.
                </p>

                <div className="space-y-2.5">
                  {formData.images.map((url, idx) => {
                    const trimmed = url.trim();
                    const hasErr = imgErrors[idx];
                    return (
                      <div
                        key={idx}
                        className="flex items-center gap-2.5 p-2 rounded-xl border border-luxury-200/80 bg-luxury-50/50"
                      >
                        {/* Thumbnail */}
                        <div className="w-11 h-11 rounded-lg bg-luxury-100 border border-luxury-200 overflow-hidden shrink-0 flex items-center justify-center">
                          {trimmed && !hasErr ? (
                            <img
                              src={trimmed}
                              alt={`Image ${idx + 1}`}
                              onError={() =>
                                setImgErrors((prev) => ({ ...prev, [idx]: true }))
                              }
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <ImageIcon
                              size={16}
                              className={hasErr ? 'text-rose-400' : 'text-luxury-400'}
                            />
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-0.5">
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-luxury-500">
                              {idx === 0 ? 'Cover Image' : `Image ${idx + 1}`}
                            </span>
                            {idx > 0 && trimmed && (
                              <button
                                type="button"
                                onClick={() => makeCoverImage(idx)}
                                className="text-[10px] font-medium text-luxury-600 hover:text-luxury-950 underline underline-offset-2"
                              >
                                Make cover
                              </button>
                            )}
                          </div>
                          <input
                            type="text"
                            value={url}
                            onChange={(e) => handleImageChange(idx, e.target.value)}
                            placeholder="/products/candle.jpg or https://..."
                            className="w-full text-xs text-luxury-900 placeholder:text-luxury-400 bg-white px-2.5 py-1.5 rounded-lg border border-luxury-200 focus:outline-none focus:border-luxury-600"
                          />
                        </div>

                        {formData.images.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeImageField(idx)}
                            aria-label={`Remove image ${idx + 1}`}
                            className="p-1.5 rounded-lg text-luxury-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0"
                          >
                            <Trash2 size={15} />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Section: Visibility & Badges */}
              <div className="bg-white rounded-2xl border border-luxury-200/80 p-5 shadow-sm space-y-3">
                <div className="flex items-center gap-2 pb-2 border-b border-luxury-100">
                  <Sparkles size={15} className="text-luxury-500" />
                  <h4 className="text-xs uppercase tracking-widest font-semibold text-luxury-800">
                    Visibility & Tags
                  </h4>
                </div>

                <div className="space-y-2">
                  {visibilityOptions.map(({ key, title, desc, icon: Icon }) => {
                    const checked = Boolean(formData[key]);
                    return (
                      <label
                        key={key}
                        className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all select-none ${
                          checked
                            ? 'bg-luxury-900/5 border-luxury-700 shadow-sm'
                            : 'bg-luxury-50/40 border-luxury-200 hover:border-luxury-300'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) =>
                            setFormData({ ...formData, [key]: e.target.checked })
                          }
                          className="sr-only"
                        />
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            checked
                              ? 'bg-luxury-900 text-luxury-50'
                              : 'bg-white text-luxury-500 border border-luxury-200'
                          }`}
                        >
                          <Icon size={15} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-luxury-900">{title}</p>
                          <p className="text-[11px] text-luxury-500 leading-tight mt-0.5">
                            {desc}
                          </p>
                        </div>
                        <div
                          className={`w-9 h-5 rounded-full relative transition-colors shrink-0 ${
                            checked ? 'bg-luxury-900' : 'bg-luxury-200'
                          }`}
                        >
                          <span
                            className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                              checked ? 'translate-x-4 left-0.5' : 'translate-x-0 left-0.5'
                            }`}
                          />
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        </form>

        {/* Pinned Footer */}
        <div className="flex items-center justify-between gap-3 px-5 sm:px-7 py-4 bg-white border-t border-luxury-200/80 shrink-0">
          <p className="hidden sm:block text-[11px] text-luxury-400">
            Fields marked with <span className="text-rose-500">*</span> are required
          </p>
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="flex-1 sm:flex-initial text-xs uppercase tracking-wider font-semibold px-5 py-3 rounded-xl border border-luxury-300 text-luxury-700 hover:bg-luxury-100 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="admin-product-form"
              disabled={saving || discountInvalid}
              className="flex-1 sm:flex-initial btn-luxury rounded-xl text-xs py-3 px-7 gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {saving && <Loader2 size={15} className="animate-spin" />}
              <span>
                {saving
                  ? 'Saving...'
                  : productToEdit
                  ? 'Save Changes'
                  : 'Create Product'}
              </span>
            </button>
          </div>
        </div>

      </div>
    </div>,
    document.body
  );
};
