import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Package, 
  ShoppingBag, 
  Users, 
  TrendingUp, 
  ArrowUpRight, 
  Clock, 
  Plus, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { fetchAllOrders } from '../firebase/orderService';
import { fetchAllCustomers } from '../firebase/authService';
import { formatCurrency, formatDate } from '../utils/formatters';
import { seedAllToFirestore } from '../firebase/seedFirestore';
import { useAuth } from '../context/AuthContext';
import { useGlobalLoader } from '../context/LoadingContext';
import toast from 'react-hot-toast';

export const AdminDashboard = () => {
  const { user } = useAuth();
  const { products, loadProducts } = useProducts();
  const { startLoading, stopLoading } = useGlobalLoader();
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);

  const handleSeedDatabase = async () => {
    setSeeding(true);
    startLoading('Syncing database...');
    try {
      await seedAllToFirestore();
      await loadProducts();
      toast.success('🎉 Cloud Firestore successfully populated with products, coupons, and categories!');
    } catch (err) {
      toast.error('Seeding notice: ' + (err.message || 'Check Firestore security rules'));
    } finally {
      setSeeding(false);
      stopLoading();
    }
  };

  useEffect(() => {
    const loadOverviewData = async () => {
      startLoading('Loading dashboard overview...');
      try {
        const [ordersData, customersData] = await Promise.all([
          fetchAllOrders(),
          fetchAllCustomers()
        ]);
        setOrders(ordersData);
        setCustomers(customersData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
        stopLoading();
      }
    };
    loadOverviewData();
  }, []);

  const totalRevenue = orders.reduce((acc, order) => {
    return acc + (order.pricing?.total || 0);
  }, 0);

  const candleCount = products.filter(p => p.category === 'candles').length;
  const bagCount = products.filter(p => p.category === 'handbags').length;

  const getStatusBadge = (status) => {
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

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header & Quick Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-luxury-200">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-luxury-500 block mb-1">
            Welcome back, {user?.displayName || 'Administrator'} • Executive Atelier
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-luxury-950 font-normal">
            Boutique Overview
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSeedDatabase}
            disabled={seeding}
            className="btn-gold rounded-xl text-xs py-2.5 px-4 flex items-center gap-1.5 shadow-sm disabled:opacity-50"
            title="Upload initial catalog to Cloud Firestore"
          >
            <Sparkles size={15} />
            <span>{seeding ? 'Populating Database...' : '✨ Seed Firestore Database'}</span>
          </button>

          <Link
            to="/admin/products"
            className="btn-luxury rounded-xl text-xs py-2.5 px-4 flex items-center gap-1.5 shadow-sm"
          >
            <Plus size={15} />
            <span>Manage Products</span>
          </Link>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Total Revenue */}
        <div className="bg-white rounded-3xl p-6 border border-luxury-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-luxury-400 mb-4">
            <span className="text-xs uppercase tracking-wider font-semibold text-luxury-600">
              Total Revenue
            </span>
            <div className="w-10 h-10 rounded-2xl bg-luxury-100 text-luxury-700 flex items-center justify-center">
              <TrendingUp size={18} />
            </div>
          </div>
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl text-luxury-950 font-medium">
              {formatCurrency(totalRevenue)}
            </h3>
            <p className="text-[11px] text-emerald-600 flex items-center gap-1 mt-1 font-medium">
              <ArrowUpRight size={13} /> +18.4% this quarter
            </p>
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-white rounded-3xl p-6 border border-luxury-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-luxury-400 mb-4">
            <span className="text-xs uppercase tracking-wider font-semibold text-luxury-600">
              Total Orders
            </span>
            <div className="w-10 h-10 rounded-2xl bg-luxury-100 text-luxury-700 flex items-center justify-center">
              <ShoppingBag size={18} />
            </div>
          </div>
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl text-luxury-950 font-medium">
              {orders.length}
            </h3>
            <p className="text-[11px] text-luxury-500 mt-1">
              Active order pipeline
            </p>
          </div>
        </div>

        {/* Total Products */}
        <div className="bg-white rounded-3xl p-6 border border-luxury-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-luxury-400 mb-4">
            <span className="text-xs uppercase tracking-wider font-semibold text-luxury-600">
              Active Catalog
            </span>
            <div className="w-10 h-10 rounded-2xl bg-luxury-100 text-luxury-700 flex items-center justify-center">
              <Package size={18} />
            </div>
          </div>
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl text-luxury-950 font-medium">
              {products.length} Products
            </h3>
            <p className="text-[11px] text-luxury-500 mt-1">
              {candleCount} Candles • {bagCount} Handbags
            </p>
          </div>
        </div>

        {/* Total Customers */}
        <div className="bg-white rounded-3xl p-6 border border-luxury-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-luxury-400 mb-4">
            <span className="text-xs uppercase tracking-wider font-semibold text-luxury-600">
              Registered Clients
            </span>
            <div className="w-10 h-10 rounded-2xl bg-luxury-100 text-luxury-700 flex items-center justify-center">
              <Users size={18} />
            </div>
          </div>
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl text-luxury-950 font-medium">
              {customers.length}
            </h3>
            <p className="text-[11px] text-luxury-500 mt-1">
              High repeat patronage
            </p>
          </div>
        </div>

      </div>

      {/* Sales Breakdown & Category Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Category Performance */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-luxury-200 shadow-sm space-y-6">
          <h3 className="font-serif text-xl text-luxury-900 font-medium pb-3 border-b border-luxury-100">
            Category Share
          </h3>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1.5 font-medium">
                <span className="text-luxury-700">Luxury Scented Candles</span>
                <span className="text-luxury-900">{candleCount} styles ({Math.round((candleCount / (products.length || 1)) * 100)}%)</span>
              </div>
              <div className="w-full bg-luxury-100 rounded-full h-2">
                <div 
                  className="bg-luxury-600 h-full rounded-full" 
                  style={{ width: `${(candleCount / (products.length || 1)) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5 font-medium">
                <span className="text-luxury-700">Artisanal Handbags</span>
                <span className="text-luxury-900">{bagCount} styles ({Math.round((bagCount / (products.length || 1)) * 100)}%)</span>
              </div>
              <div className="w-full bg-luxury-100 rounded-full h-2">
                <div 
                  className="bg-luxury-900 h-full rounded-full" 
                  style={{ width: `${(bagCount / (products.length || 1)) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-luxury-50 border border-luxury-200/80 text-xs text-luxury-700 space-y-2">
            <div className="flex items-center gap-1.5 font-semibold text-luxury-900">
              <Sparkles size={14} className="text-luxury-600" />
              <span>Inventory Insight</span>
            </div>
            <p className="font-light text-[11px] leading-relaxed">
              Candle demand peaks during festival & gifting seasons. Italian leather totes remain the highest gross margin category.
            </p>
          </div>
        </div>

        {/* Recent Orders Table */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-luxury-200 shadow-sm">
          <div className="flex items-center justify-between pb-3 mb-6 border-b border-luxury-100">
            <h3 className="font-serif text-xl text-luxury-900 font-medium">
              Recent Orders
            </h3>
            <Link
              to="/admin/orders"
              className="text-xs uppercase tracking-wider font-semibold text-luxury-700 hover:text-luxury-950 flex items-center gap-1"
            >
              <span>View All Orders</span>
              <ArrowUpRight size={13} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-luxury-100 text-luxury-400 uppercase tracking-wider text-[10px]">
                  <th className="pb-3 font-semibold">Order ID</th>
                  <th className="pb-3 font-semibold">Customer</th>
                  <th className="pb-3 font-semibold">Status</th>
                  <th className="pb-3 font-semibold">Total</th>
                  <th className="pb-3 font-semibold">Date</th>
                  <th className="pb-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-luxury-100">
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id} className="hover:bg-luxury-50/60 transition-colors">
                    <td className="py-3.5 font-mono font-semibold text-luxury-900">
                      #{order.id}
                    </td>
                    <td className="py-3.5 text-luxury-800">
                      <p className="font-medium">{order.customerName}</p>
                      <p className="text-[10px] text-luxury-400">{order.customerEmail}</p>
                    </td>
                    <td className="py-3.5">
                      <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${getStatusBadge(order.orderStatus)}`}>
                        {order.orderStatus}
                      </span>
                    </td>
                    <td className="py-3.5 font-semibold text-luxury-900">
                      {formatCurrency(order.pricing?.total)}
                    </td>
                    <td className="py-3.5 text-luxury-500">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="py-3.5 text-right">
                      <Link
                        to="/admin/orders"
                        className="text-luxury-600 hover:text-luxury-950 font-medium underline"
                      >
                        Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
};

