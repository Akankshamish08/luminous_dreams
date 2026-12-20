import React, { useState } from 'react';
import { Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  Sparkles, 
  Store,
  CheckCircle2,
  KeyRound
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { STATIC_ADMINS } from '../firebase/authService';

export const AdminLoginPage = () => {
  const { user, isAdmin, login, loading } = useAuth();
  const [email, setEmail] = useState('abhishek@gmail.com');
  const [password, setPassword] = useState('12345678');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedAdmin, setSelectedAdmin] = useState('abhishek@gmail.com');
  
  const navigate = useNavigate();
  const location = useLocation();

  // If already authenticated as administrator, go directly to admin dashboard
  if (user && isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  const handleSelectAdmin = (adminEmail) => {
    setSelectedAdmin(adminEmail);
    setEmail(adminEmail);
    setPassword('12345678');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      const target = location.state?.from?.pathname || '/admin';
      navigate(target, { replace: true });
    } catch (err) {
      // toast notification handled inside login
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-luxury-950 via-luxury-900 to-black text-luxury-100 flex flex-col justify-between py-10 px-4 sm:px-6 relative overflow-hidden font-sans">
      
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-luxury-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-luxury-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Top Navbar / Back to boutique link */}
      <div className="max-w-6xl mx-auto w-full flex items-center justify-between z-10">
        <Link to="/" className="inline-flex items-center gap-2 group">
          <span className="font-serif text-2xl text-white tracking-tight group-hover:text-luxury-300 transition-colors">
            Luminous Dreams
          </span>
          <span className="text-[9px] uppercase tracking-[0.25em] text-luxury-400 font-sans block ml-1 py-0.5 px-2 rounded-full border border-luxury-800 bg-luxury-900/60">
            Admin Suite
          </span>
        </Link>

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-luxury-400 hover:text-white transition-colors py-2 px-3.5 rounded-xl bg-luxury-900/80 border border-luxury-800 hover:border-luxury-700"
        >
          <Store size={14} />
          <span>Live Boutique</span>
        </Link>
      </div>

      {/* Center Auth Card */}
      <div className="max-w-md w-full mx-auto my-8 z-10 animate-fade-in">
        <div className="bg-luxury-900/90 backdrop-blur-xl rounded-3xl p-7 sm:p-10 border border-luxury-800 shadow-2xl relative overflow-hidden">
          
          {/* Top Gold Accent Line */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-luxury-400 to-transparent" />

          {/* Portal Crest */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-luxury-800/90 border border-luxury-700 flex items-center justify-center text-luxury-300 shadow-lg mb-4">
              <ShieldCheck size={28} className="text-luxury-400" />
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl text-white font-normal tracking-wide">
              Administrative Atelier
            </h1>
            <p className="text-xs text-luxury-400 font-light mt-1.5 leading-relaxed">
              Executive access portal for catalogue curation, order fulfillment, and boutique analytics.
            </p>
          </div>

          {/* Quick Co-Founder Switcher Tabs */}
          <div className="mb-6">
            <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-luxury-400 block mb-2 text-center">
              Select Co-Founder Profile
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleSelectAdmin('abhishek@gmail.com')}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  selectedAdmin === 'abhishek@gmail.com'
                    ? 'bg-luxury-800 border-luxury-500 shadow-md ring-1 ring-luxury-400/30'
                    : 'bg-luxury-950/60 border-luxury-800 hover:border-luxury-700 text-luxury-400'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-xs text-white">Abhishek</span>
                  {selectedAdmin === 'abhishek@gmail.com' && (
                    <CheckCircle2 size={13} className="text-luxury-400" />
                  )}
                </div>
                <p className="text-[10px] text-luxury-400 font-mono truncate">
                  abhishek@gmail.com
                </p>
              </button>

              <button
                type="button"
                onClick={() => handleSelectAdmin('bhawna@gmail.com')}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  selectedAdmin === 'bhawna@gmail.com'
                    ? 'bg-luxury-800 border-luxury-500 shadow-md ring-1 ring-luxury-400/30'
                    : 'bg-luxury-950/60 border-luxury-800 hover:border-luxury-700 text-luxury-400'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-xs text-white">Bhawna</span>
                  {selectedAdmin === 'bhawna@gmail.com' && (
                    <CheckCircle2 size={13} className="text-luxury-400" />
                  )}
                </div>
                <p className="text-[10px] text-luxury-400 font-mono truncate">
                  bhawna@gmail.com
                </p>
              </button>
            </div>
          </div>

          {/* Sign In Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Email Field */}
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-luxury-300 mb-1.5">
                Admin Email
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-luxury-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSelectedAdmin(e.target.value);
                  }}
                  required
                  placeholder="abhishek@gmail.com or bhawna@gmail.com"
                  className="w-full text-xs pl-10 pr-4 py-3 rounded-xl bg-luxury-950/80 border border-luxury-800 text-white placeholder:text-luxury-600 focus:outline-none focus:border-luxury-500 focus:ring-1 focus:ring-luxury-500 font-mono transition-colors"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[11px] uppercase tracking-wider font-semibold text-luxury-300">
                  Master Password
                </label>
                <span className="text-[10px] text-luxury-400 font-mono">
                  Default: <strong>12345678</strong>
                </span>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-luxury-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full text-xs pl-10 pr-10 py-3 rounded-xl bg-luxury-950/80 border border-luxury-800 text-white placeholder:text-luxury-600 focus:outline-none focus:border-luxury-500 focus:ring-1 focus:ring-luxury-500 font-mono transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-luxury-500 hover:text-luxury-300 transition-colors p-1"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 py-3.5 px-6 rounded-xl bg-gradient-to-r from-luxury-500 via-luxury-600 to-luxury-500 hover:from-luxury-400 hover:to-luxury-600 text-white font-semibold text-xs tracking-widest uppercase transition-all duration-300 shadow-lg hover:shadow-luxury flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              <span>{loading ? 'Verifying Credentials...' : 'Access Admin Dashboard'}</span>
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {/* Security Credentials Footer Card */}
          <div className="mt-8 pt-6 border-t border-luxury-800/80 flex items-center justify-between text-[11px] text-luxury-400">
            <span className="flex items-center gap-1.5">
              <KeyRound size={13} className="text-luxury-500" />
              <span>Static Access Active</span>
            </span>
            <Link to="/login" className="text-luxury-400 hover:text-white transition-colors underline underline-offset-2">
              Customer Sign In →
            </Link>
          </div>

        </div>
      </div>

      {/* Footer Notes */}
      <div className="max-w-md w-full mx-auto text-center text-xs text-luxury-500 z-10 pb-2">
        <p>© {new Date().getFullYear()} Luminous Dreams Maison. Authorized Personnel Only.</p>
      </div>

    </div>
  );
};

