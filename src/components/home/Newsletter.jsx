import React, { useState } from 'react';
import { Mail, CheckCircle, ArrowRight } from 'lucide-react';
import { subscribeNewsletter } from '../../firebase/subscriberService';
import toast from 'react-hot-toast';

export const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }
    setLoading(true);
    try {
      await subscribeNewsletter(email);
      setSubscribed(true);
      toast.success('Welcome to our private circle!');
      setEmail('');
    } catch (e) {
      toast.error('Subscription error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 sm:py-24 bg-luxury-100/60 border-t border-luxury-200/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="w-14 h-14 rounded-full bg-white shadow-sm border border-luxury-200 flex items-center justify-center mx-auto mb-6 text-luxury-600">
          <Mail size={24} />
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-luxury-950 font-normal mb-4">
          Stay Inspired with Luminous Dreams
        </h2>

        <p className="text-sm sm:text-base text-luxury-600 font-light max-w-xl mx-auto mb-8 leading-relaxed">
          Be the first to receive intimate invitations to seasonal olfactory launches, private sales, and curated lifestyle editorials.
        </p>

        {subscribed ? (
          <div className="inline-flex items-center gap-2 p-4 bg-white rounded-2xl border border-luxury-300 shadow-sm text-sm text-luxury-800">
            <CheckCircle size={18} className="text-luxury-600" />
            <span>Thank you for joining our private circle. Check your inbox soon.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="w-full px-5 py-3.5 bg-white border border-luxury-300 rounded-xl text-sm text-luxury-900 placeholder:text-luxury-400 focus:outline-none focus:border-luxury-600 shadow-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto btn-luxury rounded-xl shrink-0"
            >
              <span>{loading ? 'Joining...' : 'Subscribe'}</span>
              <ArrowRight size={14} className="ml-2" />
            </button>
          </form>
        )}

      </div>
    </section>
  );
};
