import React, { useEffect, useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Eye, 
  CheckCircle2, 
  Clock, 
  Truck, 
  X, 
  MapPin, 
  Mail, 
  Phone,
  ArrowRight
} from 'lucide-react';
import { fetchAllOrders, updateOrderStatus } from '../firebase/orderService';
import { formatCurrency, formatDate } from '../utils/formatters';
import { useGlobalLoader } from '../context/LoadingContext';
import toast from 'react-hot-toast';

export const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const { startLoading, stopLoading } = useGlobalLoader();

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    setLoading(true);
    startLoading('Loading orders...');
    try {
      const data = await fetchAllOrders();
      setOrders(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      stopLoading();
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    startLoading('Updating order status...');
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, orderStatus: newStatus } : o));
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder(prev => ({ ...prev, orderStatus: newStatus }));
      }
      toast.success(`Order #${orderId} marked as ${newStatus}`);
    } catch (e) {
      toast.error('Failed to update status');
    } finally {
      stopLoading();
    }
  };

  const filteredOrders = orders.filter((o) => {
    if (statusFilter !== 'all' && o.orderStatus?.toLowerCase() !== statusFilter.toLowerCase()) {
      return false;
    }
    if (searchTerm.trim() !== '') {
      const q = searchTerm.toLowerCase();
      return (
        o.id.toLowerCase().includes(q) ||
        o.customerName?.toLowerCase().includes(q) ||
        o.customerEmail?.toLowerCase().includes(q) ||
        o.shippingAddress?.city?.toLowerCase().includes(q)
      );
    }
    return true;
  });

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
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-luxury-200 gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-luxury-500 block mb-1">
            Fulfillment & Logistics
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-luxury-950 font-normal">
            Orders Pipeline ({orders.length})
          </h1>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-luxury-200 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        
        {/* Status Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          {['all', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`text-xs uppercase tracking-wider font-semibold px-3.5 py-2 rounded-xl transition-all capitalize shrink-0 ${
                statusFilter === st
                  ? 'bg-luxury-900 text-white shadow-sm'
                  : 'bg-luxury-50 text-luxury-700 hover:bg-luxury-100'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative sm:w-64">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-luxury-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search order ID or customer..."
            className="w-full text-xs pl-9 pr-3 py-2 rounded-xl border border-luxury-200 bg-luxury-50 focus:outline-none focus:border-luxury-600 font-sans"
          />
        </div>

      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-luxury-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left text-xs min-w-[700px]">
            <thead>
              <tr className="bg-luxury-50/80 border-b border-luxury-200 text-luxury-500 uppercase tracking-wider text-[10px]">
                <th className="py-4 px-6 font-semibold">Order</th>
                <th className="py-4 px-4 font-semibold">Customer</th>
                <th className="py-4 px-4 font-semibold">Destination</th>
                <th className="py-4 px-4 font-semibold">Items</th>
                <th className="py-4 px-4 font-semibold">Total Paid</th>
                <th className="py-4 px-4 font-semibold">Status</th>
                <th className="py-4 px-6 font-semibold text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-luxury-100">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-luxury-50/50 transition-colors">
                  
                  <td className="py-4 px-6 font-mono font-semibold text-luxury-900">
                    #{order.id}
                    <span className="block text-[10px] text-luxury-400 font-sans font-normal mt-0.5">
                      {formatDate(order.createdAt)}
                    </span>
                  </td>

                  <td className="py-4 px-4">
                    <p className="font-semibold text-luxury-900">{order.customerName}</p>
                    <p className="text-[10px] text-luxury-500">{order.customerEmail}</p>
                  </td>

                  <td className="py-4 px-4 text-luxury-600">
                    <p>{order.shippingAddress?.city}, {order.shippingAddress?.state}</p>
                    <p className="text-[10px] text-luxury-400">{order.shippingAddress?.pincode}</p>
                  </td>

                  <td className="py-4 px-4 text-luxury-700">
                    {order.items?.length || 0} items
                  </td>

                  <td className="py-4 px-4">
                    <span className="font-semibold text-luxury-900">
                      {formatCurrency(order.pricing?.total)}
                    </span>
                    <span className="block text-[10px] text-emerald-700 font-medium">
                      {order.paymentMethod}
                    </span>
                  </td>

                  {/* Status Dropdown */}
                  <td className="py-4 px-4">
                    <select
                      value={order.orderStatus}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-xl cursor-pointer border-0 focus:ring-1 focus:ring-luxury-600 ${getStatusBadge(order.orderStatus)}`}
                    >
                      <option value="Confirmed">Confirmed</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>

                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="p-1.5 rounded-lg text-luxury-700 hover:text-luxury-950 hover:bg-luxury-100 transition-colors"
                      title="Inspect Order"
                    >
                      <Eye size={16} />
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inspect Order Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-luxury-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl border border-luxury-200 w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6 sm:p-8">
            
            <div className="flex items-center justify-between pb-4 border-b border-luxury-100 mb-6">
              <div>
                <span className="font-mono text-lg font-semibold text-luxury-950">
                  Order #{selectedOrder.id}
                </span>
                <span className="text-xs text-luxury-400 block mt-0.5">
                  Placed {formatDate(selectedOrder.createdAt)}
                </span>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-2 rounded-full text-luxury-400 hover:text-luxury-700 hover:bg-luxury-100"
              >
                <X size={20} />
              </button>
            </div>

            {/* Customer & Address Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-luxury-50 border border-luxury-200 text-xs mb-6">
              <div>
                <p className="font-semibold uppercase tracking-wider text-luxury-700 mb-1">Recipient</p>
                <p className="font-semibold text-luxury-900">{selectedOrder.customerName}</p>
                <p className="text-luxury-600">{selectedOrder.customerEmail}</p>
                <p className="text-luxury-600">{selectedOrder.customerPhone || selectedOrder.shippingAddress?.phone}</p>
              </div>
              <div>
                <p className="font-semibold uppercase tracking-wider text-luxury-700 mb-1">Destination</p>
                <p className="text-luxury-800">{selectedOrder.shippingAddress?.street}</p>
                <p className="text-luxury-800">{selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.state} - {selectedOrder.shippingAddress?.pincode}</p>
              </div>
            </div>

            {/* Items */}
            <div className="space-y-3 mb-6">
              <h4 className="font-serif text-base text-luxury-900 font-semibold">Purchased Items</h4>
              <div className="divide-y divide-luxury-100">
                {selectedOrder.items?.map((item, idx) => (
                  <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-10 h-12 object-cover rounded-lg bg-luxury-100" />
                      <div>
                        <p className="font-medium text-luxury-900">{item.name}</p>
                        <p className="text-luxury-500">Qty: {item.quantity} {item.variant ? `• ${item.variant}` : ''}</p>
                      </div>
                    </div>
                    <span className="font-semibold text-luxury-900">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Financial Summary */}
            <div className="pt-4 border-t border-luxury-100 text-xs space-y-1.5 mb-6">
              <div className="flex justify-between">
                <span className="text-luxury-600">Subtotal</span>
                <span className="font-medium text-luxury-900">{formatCurrency(selectedOrder.pricing?.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-luxury-600">Discount</span>
                <span className="text-emerald-700">-{formatCurrency(selectedOrder.pricing?.discount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-luxury-600">Shipping</span>
                <span>{selectedOrder.pricing?.shipping === 0 ? 'Free' : formatCurrency(selectedOrder.pricing?.shipping)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-luxury-100 font-serif text-base font-semibold text-luxury-950">
                <span>Total Amount Paid</span>
                <span>{formatCurrency(selectedOrder.pricing?.total)}</span>
              </div>
            </div>

            {/* Status Quick Control */}
            <div className="flex items-center justify-between pt-4 border-t border-luxury-100">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-luxury-600 font-medium">Update Status:</span>
                <select
                  value={selectedOrder.orderStatus}
                  onChange={(e) => handleStatusChange(selectedOrder.id, e.target.value)}
                  className="p-2 rounded-xl border border-luxury-300 text-xs font-semibold uppercase bg-white cursor-pointer"
                >
                  <option value="Confirmed">Confirmed</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="btn-luxury rounded-xl text-xs py-2 px-5"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

