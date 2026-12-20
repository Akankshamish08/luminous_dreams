import React, { useState } from 'react';
import { Mail, CheckCircle, ArrowRight, Instagram } from 'lucide-react';
import { subscribeNewsletter } from '../../firebase/subscriberService';
import toast from 'react-hot-toast';
import { RevealOnScroll } from '../common/RevealOnScroll';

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
        
        <RevealOnScroll variant="zoom-in" delay={60}>
          <div className="w-14 h-14 rounded-full bg-white shadow-sm border border-luxury-200 flex items-center justify-center mx-auto mb-6 text-luxury-600 animate-float-slow animate-glow-pulse">
            <Mail size={24} />
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={150}>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-luxury-950 font-normal mb-4">
            Stay Inspired with Luminous Dreams
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={240}>
          <p className="text-sm sm:text-base text-luxury-600 font-light max-w-xl mx-auto mb-8 leading-relaxed">
            Be the first to receive intimate invitations to seasonal olfactory launches, private sales, and curated lifestyle editorials.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={320}>
          {subscribed ? (
            <div className="inline-flex items-center gap-2 p-4 bg-white rounded-2xl border border-luxury-300 shadow-sm text-sm text-luxury-800 animate-tab-in">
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
                className="w-full px-5 py-3.5 bg-white border border-luxury-300 rounded-xl text-sm text-luxury-900 placeholder:text-luxury-400 focus:outline-none focus:border-luxury-600 shadow-sm transition-shadow focus:shadow-luxury"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto btn-luxury rounded-xl shrink-0 luxury-shimmer hover:-translate-y-0.5 group"
              >
                <span>{loading ? 'Joining...' : 'Subscribe'}</span>
                <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          )}
        </RevealOnScroll>

        <RevealOnScroll delay={400} className="mt-8 pt-6 border-t border-luxury-200/50 flex items-center justify-center">
          <a
            href="https://www.instagram.com/luminousdreams_._"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs text-luxury-600 hover:text-luxury-900 transition-colors font-medium group"
          >
            <Instagram size={15} className="text-luxury-500 group-hover:text-pink-600 group-hover:scale-110 transition-all" />
            <span>Follow our daily candle rituals on Instagram: <strong className="underline underline-offset-4">@luminousdreams_._</strong></span>
          </a>
        </RevealOnScroll>

      </div>
    </section>
  );
};

