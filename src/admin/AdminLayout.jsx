import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Star,
  Tag,
  Store,
  LogOut,
  ShieldCheck,
  Menu,
  X,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const AdminLayout = () => {
  const { user, logout, switchRole } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const adminNavItems = [
    { name: 'Overview', path: '/admin', icon: LayoutDashboard, end: true },
    { name: 'Products', path: '/admin/products', icon: Package },
    { name: 'Orders', path: '/admin/orders', icon: ShoppingBag },
    { name: 'Customers', path: '/admin/customers', icon: Users },
    { name: 'Reviews', path: '/admin/reviews', icon: Star },
    { name: 'Coupons', path: '/admin/coupons', icon: Tag },
  ];

  return (
    <div className="min-h-screen bg-luxury-100/40 flex flex-col md:flex-row font-sans">

      {/* Mobile Top Header for Admin */}
      <div className="md:hidden bg-luxury-950 text-luxury-100 p-4 flex items-center justify-between border-b border-luxury-800">
        <div className="flex items-center gap-2">
          <ShieldCheck size={20} className="text-luxury-400" />
          <span className="font-serif text-lg text-white">Luminous Admin</span>
        </div>
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-1.5 rounded-lg text-luxury-300 hover:text-white"
        >
          {isSidebarOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Backdrop overlay for mobile */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden animate-fade-in"
        />
      )}

      {/* Admin Sidebar Navigation */}
      <aside
        className={`fixed md:sticky top-0 inset-y-0 left-0 z-40 w-64 bg-luxury-950 text-luxury-100 flex flex-col justify-between p-6 transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
          } shadow-2xl md:shadow-none h-screen`}
      >
        <div>
          {/* Logo & Portal Identity */}
          <div className="pb-6 mb-6 border-b border-luxury-800">
            <Link to="/" className="block">
              <span className="font-serif text-2xl text-white block">
                Luminous Dreams
              </span>
              <span className="text-[9px] tracking-[0.25em] uppercase text-luxury-400 block mt-0.5 font-medium">
                Administrative Atelier
              </span>
            </Link>
            <div className="mt-4 px-3 py-2 rounded-xl bg-luxury-900 border border-luxury-800 text-[11px] text-luxury-300">
              <div className="flex items-center gap-1.5 font-medium text-white">
                <ShieldCheck size={14} className="text-luxury-400 shrink-0" />
                <span className="truncate">{user?.displayName || 'Administrator'}</span>
                <span className="ml-auto text-[9px] bg-luxury-800 text-luxury-300 px-1.5 py-0.5 rounded font-sans uppercase">Admin</span>
              </div>
              <p className="text-[10px] text-luxury-400 font-mono mt-0.5 truncate pl-5">
                {user?.email}
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {adminNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.end}
                  onClick={() => setIsSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-medium tracking-wider uppercase transition-all ${isActive
                      ? 'bg-luxury-800 text-white font-semibold shadow-md border-l-4 border-luxury-400'
                      : 'text-luxury-400 hover:text-luxury-100 hover:bg-luxury-900/60'
                    }`
                  }
                >
                  <Icon size={17} />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions: Storefront & Logout */}
        <div className="pt-6 border-t border-luxury-800 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs text-luxury-300 hover:text-white hover:bg-luxury-900 transition-colors"
          >
            <Store size={16} />
            <span>View Live Boutique</span>
          </Link>

          <button
            onClick={() => {
              switchRole('customer');
              navigate('/');
            }}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs text-luxury-400 hover:text-luxury-200 hover:bg-luxury-900 transition-colors text-left"
          >
            <Sparkles size={16} />
            <span>Switch to Customer</span>
          </button>

          <button
            onClick={() => {
              logout();
              navigate('/admin/login');
            }}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 transition-colors text-left"
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Content View */}
      <main className="flex-1 p-4 sm:p-8 lg:p-10 max-w-7xl overflow-y-auto">
        <Outlet />
      </main>

    </div>
  );
};

