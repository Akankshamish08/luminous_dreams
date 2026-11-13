import React, { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { CheckCircle2, Package, Truck, ArrowRight, Mail, Sparkles, MapPin } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/formatters';
import { fetchAllOrders } from '../firebase/orderService';

export const OrderConfirmationPage = () => {
  const { orderId } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(location.state?.order || null);
  const [loading, setLoading] = useState(!location.state?.order);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!order && orderId) {
      fetchAllOrders().then(orders => {
        const found = orders.find(o => o.id === orderId);
        setOrder(found || null);
        setLoading(false);
      });
    }
  }, [orderId, order]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="font-serif text-lg text-luxury-700 animate-pulse">Retrieving your order details...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="font-serif text-3xl text-luxury-900 mb-2">Order Not Found</h2>
        <p className="text-luxury-500 mb-6">Could not find an order with reference #{orderId}.</p>
        <Link to="/" className="btn-luxury rounded-xl">Return to Homepage</Link>
      </div>
    );
  }

  return (
    <div className="bg-luxury-50/50 min-h-screen py-12 sm:py-20 animate-fade-in">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Celebration Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-sm border border-emerald-100">
            <CheckCircle2 size={40} />
          </div>

          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-luxury-500 block mb-2">
            Gratitude From Luminous Dreams
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-luxury-950 font-normal mb-3">
            Your Order Is Confirmed
          </h1>
          <p className="text-base text-luxury-600 font-light max-w-md mx-auto">
            Order Reference: <strong className="font-mono text-luxury-900">{order.id}</strong>
          </p>
        </div>

        {/* Confirmation Email Alert */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-luxury-200 shadow-sm flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-luxury-100 text-luxury-700 flex items-center justify-center shrink-0">
            <Mail size={18} />
          </div>
          <p className="text-xs sm:text-sm text-luxury-700 font-light">
            An order receipt & confirmation note has been sent to <strong>{order.customerEmail}</strong>. You can track shipping updates directly.
          </p>
        </div>

        {/* Main Details Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-luxury-200 space-y-8 mb-10">
          
          {/* Order Status Timeline Steps */}
          <div>
            <h3 className="font-serif text-lg text-luxury-900 font-medium mb-4">
              Estimated Delivery: 3-5 Business Days
            </h3>
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-luxury-900 text-white flex items-center justify-center mb-1">
                  ✓
                </div>
                <span className="font-medium text-luxury-900">Confirmed</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-luxury-100 text-luxury-600 flex items-center justify-center mb-1">
                  2
                </div>
                <span className="text-luxury-500">Processing</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-luxury-100 text-luxury-600 flex items-center justify-center mb-1">
                  3
                </div>
                <span className="text-luxury-500">Shipped</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-luxury-100 text-luxury-600 flex items-center justify-center mb-1">
                  4
                </div>
                <span className="text-luxury-500">Delivered</span>
              </div>
            </div>
          </div>

          {/* Ordered Items List */}
          <div className="pt-6 border-t border-luxury-100">
            <h4 className="font-serif text-xl text-luxury-900 font-normal mb-4">
              Items in Your Package
            </h4>
            <div className="divide-y divide-luxury-100">
              {order.items?.map((item, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="w-14 h-16 object-cover rounded-xl bg-luxury-100" />
                    <div>
                      <p className="font-serif text-sm font-medium text-luxury-900">{item.name}</p>
                      {item.variant && <p className="text-luxury-500">Size: {item.variant}</p>}
                      {item.color && <p className="text-luxury-500">Color: {item.color}</p>}
                      <p className="text-luxury-500">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-semibold text-luxury-900">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping & Payment Summary */}
          <div className="pt-6 border-t border-luxury-100 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-luxury-700">
            <div>
              <p className="font-semibold uppercase tracking-wider text-luxury-900 mb-2 flex items-center gap-1.5">
                <MapPin size={14} className="text-luxury-600" /> Delivery Address
              </p>
              <p className="font-medium text-luxury-900">{order.shippingAddress?.name}</p>
              <p className="text-luxury-500">{order.shippingAddress?.street}</p>
              <p className="text-luxury-500">{order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.pincode}</p>
              <p className="text-luxury-500 mt-1">Phone: {order.shippingAddress?.phone}</p>
            </div>

            <div>
              <p className="font-semibold uppercase tracking-wider text-luxury-900 mb-2">
                Payment Breakdown
              </p>
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span>Method:</span>
                  <span className="font-medium text-luxury-900">{order.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span>Status:</span>
                  <span className="text-emerald-700 font-semibold">{order.paymentStatus}</span>
                </div>
                {order.paymentId && (
                  <div className="flex justify-between font-mono text-[11px]">
                    <span>Payment Ref:</span>
                    <span>{order.paymentId}</span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t border-luxury-100 text-sm font-semibold text-luxury-900">
                  <span>Total Paid:</span>
                  <span>{formatCurrency(order.pricing?.total)}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/orders" className="w-full sm:w-auto btn-luxury rounded-xl">
            <span>View All Orders</span>
            <ArrowRight size={14} className="ml-2" />
          </Link>
          <Link to="/" className="w-full sm:w-auto btn-luxury-outline rounded-xl bg-white">
            <span>Return to Sanctuary</span>
          </Link>
        </div>

      </div>
    </div>
  );
};
