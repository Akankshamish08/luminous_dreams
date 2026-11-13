import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { resetPassword } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await resetPassword(email);
      setSubmitted(true);
    } catch (e) {
      // toast shown in auth
    } finally {
      setLoading(false);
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
            Reset Password
          </h2>
          <p className="text-xs text-luxury-500 font-light mt-1">
            Enter your account email to receive reset instructions
          </p>
        </div>

        {submitted ? (
          <div className="text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 size={24} />
            </div>
            <p className="text-sm text-luxury-800 font-medium">
              Check your inbox at {email}
            </p>
            <p className="text-xs text-luxury-500 font-light">
              We have dispatched password recovery instructions to your email address.
            </p>
            <Link to="/login" className="btn-luxury rounded-xl text-xs py-3 w-full block mt-4">
              Return to Login
            </Link>
          </div>
        ) : (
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

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-luxury rounded-xl py-3.5 flex items-center justify-center gap-2 mt-6 shadow-md hover:shadow-luxury disabled:opacity-50"
            >
              <span>{loading ? 'Sending...' : 'Send Recovery Email'}</span>
              <ArrowRight size={14} />
            </button>
          </form>
        )}

        <div className="mt-8 pt-6 border-t border-luxury-100 text-center">
          <Link to="/login" className="inline-flex items-center gap-1.5 text-xs text-luxury-600 hover:text-luxury-900 font-medium">
            <ArrowLeft size={14} />
            <span>Back to Login</span>
          </Link>
        </div>

      </div>
    </div>
  );
};
