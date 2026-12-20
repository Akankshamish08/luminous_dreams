import React, { useEffect, useState } from 'react';
import { Tag, Plus, Trash2, X, CheckCircle, AlertCircle, ToggleLeft, ToggleRight } from 'lucide-react';
import { fetchAllCoupons, saveCoupon, deleteCoupon } from '../firebase/couponService';
import { formatCurrency } from '../utils/formatters';
import { useGlobalLoader } from '../context/LoadingContext';
import toast from 'react-hot-toast';

export const AdminCoupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { startLoading, stopLoading } = useGlobalLoader();

  const [newCoupon, setNewCoupon] = useState({
    code: '',
    type: 'percentage',
    discountPercent: 15,
    discountAmount: 500,
    minOrderAmount: 1999,
    expiresAt: '2027-12-31',
    isActive: true
  });

  useEffect(() => {
    loadCoupons();
  }, []);

  const loadCoupons = async () => {
    setLoading(true);
    startLoading('Loading coupons...');
    try {
      const data = await fetchAllCoupons();
      setCoupons(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      stopLoading();
    }
  };

  const handleToggleActive = async (coupon) => {
    startLoading('Updating coupon...');
    try {
      const updated = { ...coupon, isActive: !coupon.isActive };
      await saveCoupon(updated);
      setCoupons(prev => prev.map(c => c.code === coupon.code ? updated : c));
      toast.success(`Coupon ${coupon.code} is now ${updated.isActive ? 'Active' : 'Inactive'}`);
    } catch (e) {
      toast.error('Failed to update coupon');
    } finally {
      stopLoading();
    }
  };

  const handleDelete = async (code) => {
    if (window.confirm(`Delete coupon "${code}"?`)) {
      startLoading('Deleting coupon...');
      try {
        await deleteCoupon(code);
        setCoupons(prev => prev.filter(c => c.code !== code));
        toast.success(`Coupon ${code} removed.`);
      } catch (e) {
        toast.error('Failed to delete coupon');
      } finally {
        stopLoading();
      }
    }
  };

  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    if (!newCoupon.code.trim()) {
      toast.error('Please enter a coupon code.');
      return;
    }
    startLoading('Creating coupon...');
    try {
      const saved = await saveCoupon({
        ...newCoupon,
        code: newCoupon.code.toUpperCase().trim(),
        discountPercent: Number(newCoupon.discountPercent),
        discountAmount: Number(newCoupon.discountAmount),
        minOrderAmount: Number(newCoupon.minOrderAmount)
      });
      setCoupons(prev => {
        const idx = prev.findIndex(c => c.code === saved.code);
        if (idx !== -1) {
          const list = [...prev];
          list[idx] = saved;
          return list;
        }
        return [...prev, saved];
      });
      setIsModalOpen(false);
      toast.success(`Coupon ${saved.code} created!`);
      setNewCoupon({
        code: '',
        type: 'percentage',
        discountPercent: 15,
        discountAmount: 500,
        minOrderAmount: 1999,
        expiresAt: '2027-12-31',
        isActive: true
      });
    } catch (e) {
      toast.error('Failed to create coupon');
    } finally {
      stopLoading();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-luxury-200 gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-luxury-500 block mb-1">
            Promotions & Incentives
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-luxury-950 font-normal">
            Discount Coupons ({coupons.length})
          </h1>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="btn-luxury rounded-xl text-xs py-3 px-5 flex items-center gap-2 shadow-sm self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Create Coupon</span>
        </button>
      </div>

      {/* Coupons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coupons.map((coupon) => (
          <div
            key={coupon.code}
            className="bg-white rounded-3xl p-6 border border-luxury-200 shadow-sm flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-base font-bold text-luxury-950 tracking-wider bg-luxury-100 px-3 py-1 rounded-xl">
                  {coupon.code}
                </span>
                <button
                  onClick={() => handleToggleActive(coupon)}
                  className={`text-xs px-2.5 py-1 rounded-full font-semibold transition-colors ${
                    coupon.isActive
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-luxury-200 text-luxury-600'
                  }`}
                >
                  {coupon.isActive ? 'Active' : 'Disabled'}
                </button>
              </div>

              <h4 className="font-serif text-2xl text-luxury-900 font-medium mt-2">
                {coupon.type === 'percentage'
                  ? `${coupon.discountPercent}% OFF`
                  : `${formatCurrency(coupon.discountAmount)} OFF`}
              </h4>

              <div className="space-y-1 text-xs text-luxury-500 mt-2 font-light">
                <p>Min Order: <strong>{formatCurrency(coupon.minOrderAmount || 0)}</strong></p>
                <p>Expires: {coupon.expiresAt ? coupon.expiresAt : 'No expiry set'}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-luxury-100 flex items-center justify-between">
              <span className="text-[11px] text-luxury-400 capitalize">
                Type: {coupon.type}
              </span>
              <button
                onClick={() => handleDelete(coupon.code)}
                className="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                title="Delete coupon"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create Coupon Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-luxury-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl border border-luxury-200 w-full max-w-md p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-luxury-100 mb-6">
              <h3 className="font-serif text-2xl text-luxury-950 font-medium">Create New Coupon</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-luxury-400 hover:text-luxury-700">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateCoupon} className="space-y-4 text-xs">
              <div>
                <label className="block uppercase tracking-wider font-semibold text-luxury-700 mb-1">
                  Coupon Code *
                </label>
                <input
                  type="text"
                  value={newCoupon.code}
                  onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value.toUpperCase() })}
                  required
                  placeholder="e.g. FESTIVE25"
                  className="w-full text-xs p-3 rounded-xl border border-luxury-300 uppercase font-mono font-bold focus:outline-none focus:border-luxury-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block uppercase tracking-wider font-semibold text-luxury-700 mb-1">
                    Discount Type
                  </label>
                  <select
                    value={newCoupon.type}
                    onChange={(e) => setNewCoupon({ ...newCoupon, type: e.target.value })}
                    className="w-full text-xs p-3 rounded-xl border border-luxury-300 focus:outline-none focus:border-luxury-600 cursor-pointer"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount (₹)</option>
                  </select>
                </div>

                <div>
                  <label className="block uppercase tracking-wider font-semibold text-luxury-700 mb-1">
                    {newCoupon.type === 'percentage' ? 'Percentage Value (%)' : 'Fixed Amount (₹)'}
                  </label>
                  <input
                    type="number"
                    value={newCoupon.type === 'percentage' ? newCoupon.discountPercent : newCoupon.discountAmount}
                    onChange={(e) => setNewCoupon({ 
                      ...newCoupon, 
                      [newCoupon.type === 'percentage' ? 'discountPercent' : 'discountAmount']: e.target.value 
                    })}
                    required
                    className="w-full text-xs p-3 rounded-xl border border-luxury-300 focus:outline-none focus:border-luxury-600"
                  />
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-wider font-semibold text-luxury-700 mb-1">
                  Minimum Order Amount (₹)
                </label>
                <input
                  type="number"
                  value={newCoupon.minOrderAmount}
                  onChange={(e) => setNewCoupon({ ...newCoupon, minOrderAmount: e.target.value })}
                  placeholder="1999"
                  className="w-full text-xs p-3 rounded-xl border border-luxury-300 focus:outline-none focus:border-luxury-600"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider font-semibold text-luxury-700 mb-1">
                  Expiration Date
                </label>
                <input
                  type="date"
                  value={newCoupon.expiresAt}
                  onChange={(e) => setNewCoupon({ ...newCoupon, expiresAt: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-luxury-300 focus:outline-none focus:border-luxury-600 cursor-pointer"
                />
              </div>

              <div className="pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newCoupon.isActive}
                    onChange={(e) => setNewCoupon({ ...newCoupon, isActive: e.target.checked })}
                    className="rounded accent-luxury-900"
                  />
                  <span>Active immediately</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-luxury-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-luxury-300 text-luxury-700 hover:bg-luxury-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-luxury rounded-xl py-2.5 px-5"
                >
                  Create Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

