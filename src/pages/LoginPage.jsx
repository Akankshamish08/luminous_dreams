import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Lock, Mail, ArrowRight, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ADMIN_EMAILS } from '../firebase/authService';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const loggedUser = await login(email, password);
      const isUserAdmin = Boolean(
        loggedUser?.role === 'admin' ||
        ADMIN_EMAILS.includes(loggedUser?.email?.toLowerCase())
      );
      if (isUserAdmin && from === '/') {
        navigate('/admin', { replace: true });
      } else {
        navigate(from, { replace: true });
      }
    } catch (err) {
      // toast is triggered inside login
    }
  };

  const fillQuickAdmin = (adminEmail, adminPassword) => {
    setEmail(adminEmail);
    setPassword(adminPassword);
  };

  const fillQuickCustomer = () => {
    setEmail('customer@lifestyle.com');
    setPassword('Customer@2026');
  };

  return (
    <div className="bg-luxury-50/50 min-h-screen py-16 sm:py-24 flex items-center justify-center animate-fade-in px-4">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-luxury-200">

        {/* Brand Header */}
        <div className="text-center mb-6">
          <Link to="/" className="inline-block mb-3">
            <span className="font-serif text-3xl text-luxury-950 font-normal">
              Luminous Dreams
            </span>
          </Link>
          <h2 className="font-serif text-2xl text-luxury-900 font-medium">
            Welcome Back
          </h2>
          <p className="text-xs text-luxury-500 font-light mt-1">
            Sign in to access the Admin Dashboard, wishlist & orders
          </p>
        </div>

        {/* Static Admin Quick Access Card */}
        <div className="mb-6 p-4 rounded-2xl bg-luxury-50 border border-luxury-200/90 text-center">
          <div className="flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-wider font-semibold text-luxury-900 mb-2.5">
            <ShieldCheck size={15} className="text-luxury-600" />
            <span>Authorized Admin Credentials</span>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-2.5">
            <button
              type="button"
              onClick={() => fillQuickAdmin('abhishek@gmail.com', '12345678')}
              className="py-2.5 px-3 bg-luxury-900 text-luxury-50 rounded-xl text-left hover:bg-luxury-800 transition-all shadow-sm border border-luxury-800 group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Abhishek</span>
                <span className="text-[9px] bg-luxury-700 text-luxury-200 px-1.5 py-0.5 rounded-full">Admin</span>
              </div>
              <span className="text-[10px] text-luxury-300 font-mono block truncate mt-0.5">
                abhishek@gmail.com
              </span>
            </button>

            <button
              type="button"
              onClick={() => fillQuickAdmin('bhawna@gmail.com', '12345678')}
              className="py-2.5 px-3 bg-luxury-900 text-luxury-50 rounded-xl text-left hover:bg-luxury-800 transition-all shadow-sm border border-luxury-800 group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Bhawna</span>
                <span className="text-[9px] bg-luxury-700 text-luxury-200 px-1.5 py-0.5 rounded-full">Admin</span>
              </div>
              <span className="text-[10px] text-luxury-300 font-mono block truncate mt-0.5">
                bhawna@gmail.com
              </span>
            </button>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-luxury-200/70 text-[11px] text-luxury-600 px-1">
            <span>Password: <strong className="font-mono text-luxury-950 font-semibold">12345678</strong></span>
            <button
              type="button"
              onClick={fillQuickCustomer}
              className="text-luxury-700 hover:text-luxury-950 font-medium underline underline-offset-2 flex items-center gap-1"
            >
              <UserCheck size={12} />
              <span>Customer Demo</span>
            </button>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-luxury-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="name@example.com"
                className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-luxury-300 text-luxury-900 focus:outline-none focus:border-luxury-600"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs uppercase tracking-wider font-semibold text-luxury-700">
                Password
              </label>
              <Link to="/forgot-password" className="text-xs text-luxury-500 hover:text-luxury-900">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-luxury-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-luxury-300 text-luxury-900 focus:outline-none focus:border-luxury-600"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-luxury rounded-xl py-3.5 flex items-center justify-center gap-2 mt-6 shadow-md hover:shadow-luxury disabled:opacity-50"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
            <ArrowRight size={14} />
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-luxury-100 text-center space-y-3">
          <p className="text-xs text-luxury-600">
            Don't have an account yet?{' '}
            <Link to="/register" className="font-semibold text-luxury-900 hover:underline">
              Create an account
            </Link>
          </p>

          <div className="pt-2">
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1.5 text-xs text-luxury-700 hover:text-luxury-950 font-medium py-1.5 px-3.5 rounded-full bg-luxury-100 hover:bg-luxury-200 transition-colors"
            >
              <ShieldCheck size={13} className="text-luxury-600" />
              <span>Dedicated Admin Panel Portal Page →</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
