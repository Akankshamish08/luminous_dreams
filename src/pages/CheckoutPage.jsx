import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  CreditCard, 
  Banknote, 
  Lock, 
  Truck, 
  CheckCircle2, 
  MapPin, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../firebase/orderService';
import { initiateRazorpayPayment } from '../utils/razorpayMock';
import { formatCurrency } from '../utils/formatters';
import { useGlobalLoader } from '../context/LoadingContext';
import toast from 'react-hot-toast';

export const CheckoutPage = () => {
  const { cartItems, subtotal, shippingCharges, appliedCoupon, discountAmount, finalTotal, clearCart } = useCart();
  const { user, addAddress } = useAuth();
  const { startLoading, stopLoading } = useGlobalLoader();
  const navigate = useNavigate();

  // If cart is empty, redirect
  useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/cart');
    }
  }, [cartItems, navigate]);

  // Form State
  const defaultAddress = user?.addresses?.find(a => a.isDefault) || user?.addresses?.[0];

  const [formData, setFormData] = useState({
    name: user?.displayName || defaultAddress?.name || '',
    email: user?.email || '',
    phone: user?.phone || defaultAddress?.phone || '',
    street: defaultAddress?.street || '',
    city: defaultAddress?.city || '',
    state: defaultAddress?.state || 'Maharashtra',
    pincode: defaultAddress?.pincode || '',
    saveAddressToProfile: false
  });

  const [paymentMethod, setPaymentMethod] = useState('online'); // 'online' (Razorpay) or 'cod'
  const [isProcessing, setIsProcessing] = useState(false);

  const indianStates = [
    'Andhra Pradesh', 'Assam', 'Bihar', 'Delhi', 'Goa', 'Gujarat', 
    'Haryana', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 
    'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal'
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSelectSavedAddress = (addr) => {
    setFormData(prev => ({
      ...prev,
      name: addr.name || prev.name,
      phone: addr.phone || prev.phone,
      street: addr.street,
      city: addr.city,
      state: addr.state,
      pincode: addr.pincode
    }));
    toast.success('Applied saved address');
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.email || !formData.phone || !formData.street || !formData.city || !formData.pincode) {
      toast.error('Please complete all shipping address fields.');
      return;
    }

    if (formData.pincode.length < 6) {
      toast.error('Please enter a valid 6-digit PIN code.');
      return;
    }

    setIsProcessing(true);

    const orderPayload = {
      customerId: user?.uid || 'guest-shopper',
      customerName: formData.name,
      customerEmail: formData.email,
      customerPhone: formData.phone,
      shippingAddress: {
        name: formData.name,
        phone: formData.phone,
        street: formData.street,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode
      },
      items: cartItems.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
        variant: item.selectedVariant || null,
        color: item.selectedColor || null
      })),
      pricing: {
        subtotal,
        discount: discountAmount,
        couponCode: appliedCoupon?.code || null,
        shipping: shippingCharges,
        total: finalTotal
      },
      paymentMethod: paymentMethod === 'online' ? 'Razorpay Online' : 'Cash on Delivery'
    };

    try {
      // If user wants to save address
      if (user && formData.saveAddressToProfile) {
        await addAddress({
          name: formData.name,
          phone: formData.phone,
          street: formData.street,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode
        });
      }

      if (paymentMethod === 'online') {
        // Trigger Razorpay payment gateway
        await initiateRazorpayPayment({
          amount: finalTotal,
          orderId: `TMP-${Date.now()}`,
          customerName: formData.name,
          customerEmail: formData.email,
          customerPhone: formData.phone,
          onSuccess: async (paymentDetails) => {
            startLoading('Confirming your order...');
            try {
              const finalOrder = await createOrder({
                ...orderPayload,
                paymentId: paymentDetails.paymentId,
                paymentDetails
              });
              clearCart();
              toast.success('Payment verified successfully!');
              navigate(`/order-confirmation/${finalOrder.id}`, { state: { order: finalOrder } });
            } finally {
              stopLoading();
            }
          },
          onFailure: (err) => {
            toast.error(err.message || 'Payment was declined or cancelled.');
            setIsProcessing(false);
          }
        });
      } else {
        // Cash on Delivery
        startLoading('Placing your order...');
        try {
          const finalOrder = await createOrder(orderPayload);
          clearCart();
          toast.success('Order placed successfully via Cash on Delivery!');
          navigate(`/order-confirmation/${finalOrder.id}`, { state: { order: finalOrder } });
        } finally {
          stopLoading();
        }
      }
    } catch (error) {
      console.error(error);
      toast.error('An error occurred during checkout. Please try again.');
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-luxury-50/50 min-h-screen py-10 sm:py-16 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs text-luxury-500 mb-8 font-light">
          <Link to="/cart" className="hover:text-luxury-900">Cart</Link>
          <ChevronRight size={12} />
          <span className="text-luxury-900 font-medium">Checkout & Payment</span>
        </nav>

        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-luxury-500 block mb-2">
            Secure Concierge Checkout
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-luxury-950 font-normal">
            Delivery & Payment
          </h1>
          <div className="w-12 h-0.5 bg-luxury-400 mx-auto mt-4" />
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Left Column: Delivery Address & Payment Method Selection */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* Address Form Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-luxury-200">
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-luxury-100">
                  <div className="flex items-center gap-2">
                    <MapPin size={20} className="text-luxury-600" />
                    <h3 className="font-serif text-xl sm:text-2xl text-luxury-900 font-medium">
                      Shipping Details
                    </h3>
                  </div>
                  {user && (
                    <span className="text-xs text-luxury-500">
                      Logged in as <strong>{user.email}</strong>
                    </span>
                  )}
                </div>

                {/* Saved addresses picker if available */}
                {user?.addresses && user.addresses.length > 0 && (
                  <div className="mb-6 p-4 rounded-2xl bg-luxury-50 border border-luxury-200">
                    <p className="text-xs font-semibold uppercase tracking-wider text-luxury-700 mb-2.5">
                      Use Saved Address:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {user.addresses.map((addr) => (
                        <button
                          key={addr.id}
                          type="button"
                          onClick={() => handleSelectSavedAddress(addr)}
                          className="p-3 text-left rounded-xl bg-white border border-luxury-200 hover:border-luxury-600 text-xs transition-colors"
                        >
                          <p className="font-semibold text-luxury-900">{addr.name}</p>
                          <p className="text-luxury-500 truncate">{addr.street}</p>
                          <p className="text-luxury-500">{addr.city}, {addr.pincode}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Shipping Form Fields */}
                <div className="space-y-4">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="e.g. Eleanor Vance"
                        className="w-full text-xs p-3 rounded-xl bg-white border border-luxury-300 focus:outline-none focus:border-luxury-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="e.g. eleanor@lifestyle.com"
                        className="w-full text-xs p-3 rounded-xl bg-white border border-luxury-300 focus:outline-none focus:border-luxury-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                      Mobile Number (for delivery updates) *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="+91 98765 43210"
                      className="w-full text-xs p-3 rounded-xl bg-white border border-luxury-300 focus:outline-none focus:border-luxury-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                      Street Address & Residence Details *
                    </label>
                    <input
                      type="text"
                      name="street"
                      value={formData.street}
                      onChange={handleInputChange}
                      required
                      placeholder="Apartment, suite, building, street address"
                      className="w-full text-xs p-3 rounded-xl bg-white border border-luxury-300 focus:outline-none focus:border-luxury-600"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                        City *
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        placeholder="e.g. Mumbai"
                        className="w-full text-xs p-3 rounded-xl bg-white border border-luxury-300 focus:outline-none focus:border-luxury-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                        State *
                      </label>
                      <select
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className="w-full text-xs p-3 rounded-xl bg-white border border-luxury-300 focus:outline-none focus:border-luxury-600 cursor-pointer"
                      >
                        {indianStates.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                        PIN Code *
                      </label>
                      <input
                        type="text"
                        name="pincode"
                        maxLength={6}
                        value={formData.pincode}
                        onChange={handleInputChange}
                        required
                        placeholder="e.g. 400050"
                        className="w-full text-xs p-3 rounded-xl bg-white border border-luxury-300 focus:outline-none focus:border-luxury-600"
                      />
                    </div>
                  </div>

                  {user && (
                    <div className="pt-2">
                      <label className="flex items-center gap-2 text-xs text-luxury-700 cursor-pointer">
                        <input
                          type="checkbox"
                          name="saveAddressToProfile"
                          checked={formData.saveAddressToProfile}
                          onChange={handleInputChange}
                          className="rounded text-luxury-900 accent-luxury-900"
                        />
                        <span>Save this delivery address to my account profile</span>
                      </label>
                    </div>
                  )}

                </div>

              </div>

              {/* Payment Methods Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-luxury-200">
                <div className="flex items-center gap-2 pb-4 mb-6 border-b border-luxury-100">
                  <CreditCard size={20} className="text-luxury-600" />
                  <h3 className="font-serif text-xl sm:text-2xl text-luxury-900 font-medium">
                    Select Payment Method
                  </h3>
                </div>

                <div className="space-y-3">
                  
                  {/* Option 1: Razorpay / Online Gateway */}
                  <label 
                    className={`flex items-start gap-4 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      paymentMethod === 'online'
                        ? 'border-luxury-800 bg-luxury-50/60 shadow-sm'
                        : 'border-luxury-200 hover:border-luxury-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="online"
                      checked={paymentMethod === 'online'}
                      onChange={() => setPaymentMethod('online')}
                      className="mt-1 accent-luxury-900"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-luxury-900">
                          Razorpay Online Payment (Cards, UPI, Netbanking)
                        </span>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-semibold">
                          Recommended
                        </span>
                      </div>
                      <p className="text-xs text-luxury-500 mt-1">
                        Instant encrypted checkout with UPI (Google Pay, PhonePe, Paytm), Credit/Debit cards & Netbanking.
                      </p>
                    </div>
                  </label>

                  {/* Option 2: Cash on Delivery */}
                  <label 
                    className={`flex items-start gap-4 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'border-luxury-800 bg-luxury-50/60 shadow-sm'
                        : 'border-luxury-200 hover:border-luxury-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="mt-1 accent-luxury-900"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-luxury-900">
                          Cash on Delivery (COD)
                        </span>
                        <span className="text-xs text-luxury-500">Pay on arrival</span>
                      </div>
                      <p className="text-xs text-luxury-500 mt-1">
                        Pay with cash or UPI at your doorstep when your luxury parcel arrives.
                      </p>
                    </div>
                  </label>

                </div>
              </div>

            </div>

            {/* Right Column: Order Summary & Place Order */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-luxury-200 sticky top-28 space-y-6">
                
                <h3 className="font-serif text-2xl text-luxury-950 font-normal pb-4 border-b border-luxury-100">
                  Review Your Order ({cartItems.length} items)
                </h3>

                {/* Items Mini List */}
                <div className="max-h-60 overflow-y-auto divide-y divide-luxury-100 pr-2">
                  {cartItems.map((item, i) => (
                    <div key={i} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-3">
                        <img src={item.image} alt={item.name} className="w-12 h-14 object-cover rounded-lg bg-luxury-100" />
                        <div>
                          <p className="font-serif font-medium text-luxury-900 line-clamp-1">{item.name}</p>
                          <p className="text-[11px] text-luxury-500">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="font-semibold text-luxury-900">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Financial Summary */}
                <div className="pt-4 border-t border-luxury-100 space-y-2.5 text-xs text-luxury-700">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-medium text-luxury-900">{formatCurrency(subtotal)}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span>Shipping Charges</span>
                    <span className="font-medium text-luxury-900">
                      {shippingCharges === 0 ? (
                        <span className="text-emerald-600 font-semibold uppercase text-[10px] tracking-wider">Free Express</span>
                      ) : (
                        formatCurrency(shippingCharges)
                      )}
                    </span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>Discount ({appliedCoupon?.code})</span>
                      <span>-{formatCurrency(discountAmount)}</span>
                    </div>
                  )}

                  <div className="pt-3 border-t border-luxury-100 flex justify-between items-baseline">
                    <span className="font-serif text-lg text-luxury-950 font-normal">Final Amount</span>
                    <span className="font-serif text-2xl text-luxury-900 font-semibold">{formatCurrency(finalTotal)}</span>
                  </div>
                </div>

                {/* Submit Order Button */}
                <div>
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full btn-luxury rounded-xl py-4 flex items-center justify-center gap-2 shadow-lg hover:shadow-luxury disabled:opacity-50"
                  >
                    <Lock size={16} />
                    <span>{isProcessing ? 'Securing Your Order...' : `Pay ${formatCurrency(finalTotal)}`}</span>
                  </button>
                </div>

                <div className="text-center text-[11px] text-luxury-400 space-y-1">
                  <p>By placing order, you agree to our Terms of Sale and Privacy Policy.</p>
                  <p className="flex items-center justify-center gap-1 text-luxury-600">
                    <ShieldCheck size={13} /> 256-bit SSL Bank Grade Encryption
                  </p>
                </div>

              </div>
            </div>

          </div>
        </form>

      </div>
    </div>
  );
};
