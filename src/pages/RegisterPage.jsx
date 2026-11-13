import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, User, Phone, ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters.');
      return;
    }
    try {
      await register(email, password, name, phone);
      navigate('/');
    } catch (err) {
      // toast shown in register
    }
  };

  return (
    <div className="bg-luxury-50/50 min-h-screen py-16 sm:py-24 flex items-center justify-center animate-fade-in px-4">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-luxury-200">
        
        <div className="text-center mb-8">
          <Link to="/" className="inline-block mb-3">
            <span className="font-serif text-3xl text-luxury-950 font-normal">
              Luminous Dreams
            </span>
          </Link>
          <h2 className="font-serif text-2xl text-luxury-900 font-medium">
            Join the Sanctuary
          </h2>
          <p className="text-xs text-luxury-500 font-light mt-1">
            Create an account for personalized gifting, order tracking & member privileges
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
              Full Name *
            </label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-luxury-400" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="e.g. Maya Patel"
                className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-luxury-300 text-luxury-900 focus:outline-none focus:border-luxury-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
              Email Address *
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-luxury-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="maya@example.com"
                className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-luxury-300 text-luxury-900 focus:outline-none focus:border-luxury-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
              Mobile Number
            </label>
            <div className="relative">
              <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-luxury-400" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-luxury-300 text-luxury-900 focus:outline-none focus:border-luxury-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
              Password *
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-luxury-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="At least 6 characters"
                className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-luxury-300 text-luxury-900 focus:outline-none focus:border-luxury-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
              Confirm Password *
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-luxury-400" />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                placeholder="Repeat password"
                className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-luxury-300 text-luxury-900 focus:outline-none focus:border-luxury-600"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-luxury rounded-xl py-3.5 flex items-center justify-center gap-2 mt-6 shadow-md hover:shadow-luxury disabled:opacity-50"
          >
            <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
            <ArrowRight size={14} />
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-luxury-100 text-center">
          <p className="text-xs text-luxury-600">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-luxury-900 hover:underline">
              Sign In
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};
