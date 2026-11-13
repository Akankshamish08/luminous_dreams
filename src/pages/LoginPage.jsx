import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Lock, Mail, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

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
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      // toast is triggered inside login
    }
  };

  const fillQuickDemo = (type) => {
    if (type === 'admin') {
      setEmail('admin@luminousdreams.com');
      setPassword('Admin@Luminous2026');
    } else {
      setEmail('customer@lifestyle.com');
      setPassword('Customer@2026');
    }
  };

  return (
    <div className="bg-luxury-50/50 min-h-screen py-16 sm:py-24 flex items-center justify-center animate-fade-in px-4">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-luxury-200">
        
        {/* Brand Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-block mb-3">
            <span className="font-serif text-3xl text-luxury-950 font-normal">
              Luminous Dreams
            </span>
          </Link>
          <h2 className="font-serif text-2xl text-luxury-900 font-medium">
            Welcome Back
          </h2>
          <p className="text-xs text-luxury-500 font-light mt-1">
            Sign in to access your wishlist, saved addresses & orders
          </p>
        </div>

        {/* Demo Fast Login Buttons for Quick Reviewing */}
        <div className="mb-6 p-3 rounded-2xl bg-luxury-50 border border-luxury-200 text-center">
          <p className="text-[10px] uppercase tracking-wider font-semibold text-luxury-600 mb-2">
            One-Click Demo Credentials
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => fillQuickDemo('customer')}
              className="py-1.5 px-2 bg-white rounded-xl border border-luxury-200 text-[11px] font-medium text-luxury-800 hover:bg-luxury-100"
            >
              Demo Customer
            </button>
            <button
              type="button"
              onClick={() => fillQuickDemo('admin')}
              className="py-1.5 px-2 bg-luxury-900 text-luxury-50 rounded-xl text-[11px] font-medium hover:bg-luxury-800"
            >
              Demo Admin Portal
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

        <div className="mt-8 pt-6 border-t border-luxury-100 text-center">
          <p className="text-xs text-luxury-600">
            Don't have an account yet?{' '}
            <Link to="/register" className="font-semibold text-luxury-900 hover:underline">
              Create an account
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};
