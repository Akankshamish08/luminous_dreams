import React, { useEffect, useState } from 'react';
import { Users, Search, Mail, Phone, MapPin, Package, ShieldCheck } from 'lucide-react';
import { fetchAllCustomers } from '../firebase/authService';
import { fetchAllOrders } from '../firebase/orderService';
import { formatCurrency, formatDate } from '../utils/formatters';
import { useGlobalLoader } from '../context/LoadingContext';

export const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { startLoading, stopLoading } = useGlobalLoader();

  useEffect(() => {
    const load = async () => {
      startLoading('Loading customers...');
      try {
        const [usersData, ordersData] = await Promise.all([
          fetchAllCustomers(),
          fetchAllOrders()
        ]);
        setCustomers(usersData);
        setOrders(ordersData);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
        stopLoading();
      }
    };
    load();
  }, []);

  const getCustomerMetrics = (uid, email) => {
    const matching = orders.filter(o => o.customerId === uid || (email && o.customerEmail?.toLowerCase() === email.toLowerCase()));
    const totalSpent = matching.reduce((acc, o) => acc + (o.pricing?.total || 0), 0);
    return {
      orderCount: matching.length,
      totalSpent
    };
  };

  const filtered = customers.filter(c => {
    if (searchTerm.trim() === '') return true;
    const q = searchTerm.toLowerCase();
    return (
      c.displayName?.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q) ||
      c.phone?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-luxury-200 gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-luxury-500 block mb-1">
            Clientele & Patronage
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-luxury-950 font-normal">
            Registered Customers ({customers.length})
          </h1>
        </div>

        {/* Search */}
        <div className="relative sm:w-64">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-luxury-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search customer name/email..."
            className="w-full text-xs pl-9 pr-3 py-2.5 rounded-xl border border-luxury-200 bg-white focus:outline-none focus:border-luxury-600 font-sans shadow-sm"
          />
        </div>
      </div>

      {/* Customers Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((cust) => {
          const metrics = getCustomerMetrics(cust.uid, cust.email);
          const defaultAddress = cust.addresses?.find(a => a.isDefault) || cust.addresses?.[0];

          return (
            <div
              key={cust.uid}
              className="bg-white rounded-3xl p-6 border border-luxury-200 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-luxury-100 text-luxury-800 font-serif text-lg font-semibold flex items-center justify-center">
                    {cust.displayName ? cust.displayName.charAt(0).toUpperCase() : 'C'}
                  </div>
                  <span className={`text-[10px] uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-full ${
                    cust.role === 'admin' ? 'bg-luxury-900 text-white' : 'bg-luxury-100 text-luxury-800'
                  }`}>
                    {cust.role || 'customer'}
                  </span>
                </div>

                <h3 className="font-serif text-lg text-luxury-900 font-semibold">
                  {cust.displayName || 'Valued Member'}
                </h3>
                
                <div className="space-y-1 text-xs text-luxury-600 mt-2 font-light">
                  <p className="flex items-center gap-1.5 truncate">
                    <Mail size={13} className="text-luxury-400 shrink-0" />
                    <span>{cust.email}</span>
                  </p>
                  {cust.phone && (
                    <p className="flex items-center gap-1.5">
                      <Phone size={13} className="text-luxury-400 shrink-0" />
                      <span>{cust.phone}</span>
                    </p>
                  )}
                  {defaultAddress && (
                    <p className="flex items-center gap-1.5 truncate">
                      <MapPin size={13} className="text-luxury-400 shrink-0" />
                      <span>{defaultAddress.city}, {defaultAddress.state}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Order Stats */}
              <div className="pt-4 border-t border-luxury-100 grid grid-cols-2 gap-2 text-center text-xs">
                <div className="p-2.5 rounded-xl bg-luxury-50">
                  <p className="font-serif text-lg font-semibold text-luxury-900">{metrics.orderCount}</p>
                  <p className="text-[10px] text-luxury-500 uppercase tracking-wider mt-0.5">Orders</p>
                </div>
                <div className="p-2.5 rounded-xl bg-luxury-50">
                  <p className="font-serif text-lg font-semibold text-luxury-900">{formatCurrency(metrics.totalSpent)}</p>
                  <p className="text-[10px] text-luxury-500 uppercase tracking-wider mt-0.5">Total Spent</p>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};

