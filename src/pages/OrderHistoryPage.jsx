import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Truck, Clock, CheckCircle2, ChevronRight, ExternalLink } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchOrdersByCustomer } from '../firebase/orderService';
import { formatCurrency, formatDate } from '../utils/formatters';
import { EmptyState } from '../components/common/EmptyState';

export const OrderHistoryPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    loadOrders();
  }, [user]);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const data = await fetchOrdersByCustomer(user?.uid, user?.email);
      setOrders(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered':
        return 'bg-emerald-100 text-emerald-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'processing':
        return 'bg-amber-100 text-amber-800';
      case 'cancelled':
        return 'bg-rose-100 text-rose-800';
      default:
        return 'bg-luxury-100 text-luxury-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="font-serif text-lg text-luxury-700 animate-pulse">Loading your order history...</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="py-20 min-h-[70vh] flex items-center justify-center bg-luxury-50/50">
        <EmptyState
          icon={Package}
          title="No Orders Placed Yet"
          description="When you purchase scented candles or handbags from Luminous Dreams, your order tracker will appear here."
          actionText="Discover Candles"
          actionLink="/candles"
        />
      </div>
    );
  }

  return (
    <div className="bg-luxury-50/50 min-h-screen py-10 sm:py-16 animate-fade-in">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-luxury-500 block mb-2">
            Acquisitions & Parcels
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-luxury-950 font-normal">
            Order History & Tracking
          </h1>
          <div className="w-12 h-0.5 bg-luxury-400 mx-auto mt-4" />
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-luxury-200 overflow-hidden"
            >
              {/* Order Card Top Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-luxury-100 gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-base font-semibold text-luxury-900">
                      #{order.id}
                    </span>
                    <span className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${getStatusBadgeClass(order.orderStatus)}`}>
                      {order.orderStatus}
                    </span>
                  </div>
                  <p className="text-xs text-luxury-400 mt-1">
                    Placed on {formatDate(order.createdAt)} • {order.items?.length || 0} items
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-xs text-luxury-500 uppercase tracking-wider">Total Paid</p>
                  <p className="font-serif text-xl font-semibold text-luxury-900">
                    {formatCurrency(order.pricing?.total)}
                  </p>
                </div>
              </div>

              {/* Items Display */}
              <div className="py-6 border-b border-luxury-100 space-y-4">
                {order.items?.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-16 object-cover rounded-xl bg-luxury-100 shrink-0"
                      />
                      <div>
                        <p className="font-serif text-sm font-medium text-luxury-900">{item.name}</p>
                        {item.variant && <p className="text-luxury-500">Option: {item.variant}</p>}
                        {item.color && <p className="text-luxury-500">Color: {item.color}</p>}
                        <p className="text-luxury-400">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-semibold text-luxury-900">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bottom Shipping & Tracking Details */}
              <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-luxury-600">
                <div>
                  <p className="font-medium text-luxury-800">
                    Shipping to: {order.shippingAddress?.name}, {order.shippingAddress?.city}
                  </p>
                  {order.trackingNumber && (
                    <p className="text-[11px] font-mono text-luxury-500 mt-0.5">
                      Carrier Tracking: {order.trackingNumber}
                    </p>
                  )}
                </div>

                <Link
                  to={`/order-confirmation/${order.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-luxury-900 hover:text-luxury-600"
                >
                  <span>View Full Receipt</span>
                  <ExternalLink size={13} />
                </Link>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
