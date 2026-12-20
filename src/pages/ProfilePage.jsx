import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Plus, 
  Trash2, 
  ShieldCheck, 
  Package, 
  Sparkles, 
  Check,
  Save
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export const ProfilePage = () => {
  const { user, updateProfile, addAddress, deleteAddress, switchRole, isAdmin } = useAuth();

  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [isUpdating, setIsUpdating] = useState(false);

  // New Address Modal / Form state
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddr, setNewAddr] = useState({
    name: user?.displayName || '',
    phone: user?.phone || '',
    street: '',
    city: '',
    state: 'Maharashtra',
    pincode: '',
    isDefault: false
  });

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setIsUpdating(true);
    try {
      await updateProfile({ displayName, phone });
    } catch (e) {
      console.error(e);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    if (!newAddr.street || !newAddr.city || !newAddr.pincode) {
      toast.error('Please fill in complete address details.');
      return;
    }
    try {
      await addAddress(newAddr);
      setShowAddressForm(false);
      setNewAddr({
        name: user?.displayName || '',
        phone: user?.phone || '',
        street: '',
        city: '',
        state: 'Maharashtra',
        pincode: '',
        isDefault: false
      });
      toast.success('New address added.');
    } catch (e) {
      toast.error('Failed to add address');
    }
  };

  return (
    <div className="bg-luxury-50/50 min-h-screen py-10 sm:py-16 animate-fade-in">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-8 border-b border-luxury-200 gap-4">
          <div>
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-luxury-500 block mb-1">
              Member Sanctuary
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-luxury-950 font-normal">
              My Profile & Addresses
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <Link to="/orders" className="btn-luxury-outline rounded-xl text-xs py-2.5 px-4 flex items-center gap-1.5">
              <Package size={15} />
              <span>View Order History</span>
            </Link>

            {isAdmin && (
              <Link to="/admin" className="btn-luxury rounded-xl text-xs py-2.5 px-4 flex items-center gap-1.5">
                <ShieldCheck size={15} />
                <span>Admin Dashboard</span>
              </Link>
            )}
          </div>
        </div>

        {/* Demo Fast Switcher Pill */}
        <div className="p-4 rounded-2xl bg-white border border-luxury-200 shadow-sm mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-luxury-600" />
            <span className="text-xs text-luxury-800">
              Current Access Role: <strong className="uppercase font-semibold text-luxury-950">{user?.role || 'customer'}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => switchRole('customer')}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                user?.role === 'customer' ? 'bg-luxury-900 text-white font-medium' : 'bg-luxury-50 text-luxury-700 hover:bg-luxury-100'
              }`}
            >
              Customer View
            </button>
            <button
              onClick={() => switchRole('admin')}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                user?.role === 'admin' ? 'bg-luxury-900 text-white font-medium' : 'bg-luxury-50 text-luxury-700 hover:bg-luxury-100'
              }`}
            >
              Admin Access
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Personal Information */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-luxury-200 shadow-sm h-fit">
            <h3 className="font-serif text-xl text-luxury-900 font-medium mb-4 pb-3 border-b border-luxury-100">
              Personal Information
            </h3>

            <form onSubmit={handleProfileSave} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-luxury-400" />
                  <input
                    type="email"
                    value={user?.email || ''}
                    disabled
                    className="w-full text-xs pl-10 pr-3 py-2.5 rounded-xl bg-luxury-100/60 border border-luxury-200 text-luxury-600 cursor-not-allowed"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-luxury-400" />
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    required
                    className="w-full text-xs pl-10 pr-3 py-2.5 rounded-xl bg-white border border-luxury-300 text-luxury-900 focus:outline-none focus:border-luxury-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1">
                  Mobile Number
                </label>
                <div className="relative">
                  <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-luxury-400" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full text-xs pl-10 pr-3 py-2.5 rounded-xl bg-white border border-luxury-300 text-luxury-900 focus:outline-none focus:border-luxury-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isUpdating}
                className="w-full btn-luxury rounded-xl text-xs py-3 flex items-center justify-center gap-2 mt-4"
              >
                <Save size={14} />
                <span>{isUpdating ? 'Saving...' : 'Update Details'}</span>
              </button>
            </form>
          </div>

          {/* Saved Delivery Addresses */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-luxury-200 shadow-sm">
            <div className="flex items-center justify-between pb-3 mb-6 border-b border-luxury-100">
              <h3 className="font-serif text-xl text-luxury-900 font-medium">
                Saved Delivery Addresses
              </h3>
              <button
                onClick={() => setShowAddressForm(!showAddressForm)}
                className="btn-luxury-outline rounded-xl text-xs py-1.5 px-3 flex items-center gap-1.5"
              >
                <Plus size={14} />
                <span>Add Address</span>
              </button>
            </div>

            {/* New Address Sub-form */}
            {showAddressForm && (
              <form onSubmit={handleAddAddress} className="mb-6 p-4 rounded-2xl bg-luxury-50 border border-luxury-200 space-y-3 animate-fade-in">
                <h4 className="font-serif text-base text-luxury-900 font-medium">Add Delivery Address</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Recipient Name"
                    value={newAddr.name}
                    onChange={(e) => setNewAddr({ ...newAddr, name: e.target.value })}
                    required
                    className="text-xs p-2.5 rounded-xl border border-luxury-300 bg-white"
                  />
                  <input
                    type="tel"
                    placeholder="Contact Phone"
                    value={newAddr.phone}
                    onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                    required
                    className="text-xs p-2.5 rounded-xl border border-luxury-300 bg-white"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Street / Residence Details"
                  value={newAddr.street}
                  onChange={(e) => setNewAddr({ ...newAddr, street: e.target.value })}
                  required
                  className="w-full text-xs p-2.5 rounded-xl border border-luxury-300 bg-white"
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="City"
                    value={newAddr.city}
                    onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                    required
                    className="text-xs p-2.5 rounded-xl border border-luxury-300 bg-white"
                  />
                  <input
                    type="text"
                    placeholder="State"
                    value={newAddr.state}
                    onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                    required
                    className="text-xs p-2.5 rounded-xl border border-luxury-300 bg-white"
                  />
                  <input
                    type="text"
                    placeholder="PIN Code"
                    value={newAddr.pincode}
                    maxLength={6}
                    onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                    required
                    className="text-xs p-2.5 rounded-xl border border-luxury-300 bg-white"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddressForm(false)}
                    className="text-xs px-3 py-1.5 rounded-lg text-luxury-600 hover:bg-luxury-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-luxury text-xs py-1.5 px-4 rounded-lg"
                  >
                    Save Address
                  </button>
                </div>
              </form>
            )}

            {/* Address Cards List */}
            <div className="space-y-4">
              {user?.addresses && user.addresses.length > 0 ? (
                user.addresses.map((addr) => (
                  <div key={addr.id} className="p-4 rounded-2xl border border-luxury-200 bg-luxury-50/40 flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-xs text-luxury-900">{addr.name}</span>
                        {addr.isDefault && (
                          <span className="bg-luxury-200 text-luxury-800 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                            Default Address
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-luxury-600">{addr.street}</p>
                      <p className="text-xs text-luxury-600">{addr.city}, {addr.state} - {addr.pincode}</p>
                      <p className="text-xs text-luxury-500 mt-1">Phone: {addr.phone}</p>
                    </div>

                    <button
                      onClick={() => deleteAddress(addr.id)}
                      className="p-1.5 text-luxury-400 hover:text-rose-600 transition-colors"
                      title="Delete Address"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-xs text-luxury-500 py-6 text-center">
                  No saved addresses yet. Click "Add Address" above to save one for quick checkout.
                </p>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
