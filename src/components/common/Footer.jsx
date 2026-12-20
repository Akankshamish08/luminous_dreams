import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, ArrowRight, ShieldCheck, Truck, RefreshCw, Sparkles, CheckCircle2 } from 'lucide-react';
import { subscribeNewsletter } from '../../firebase/subscriberService';
import toast from 'react-hot-toast';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address.');
      return;
    }
    setLoading(true);
    try {
      await subscribeNewsletter(email);
      setIsSubscribed(true);
      toast.success('Thank you for subscribing to Luminous Dreams.');
      setEmail('');
    } catch (err) {
      toast.error('Subscription error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-luxury-950 text-luxury-100 pt-16 pb-12 border-t border-luxury-800">
      
      {/* Brand Value Pillars */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 pb-12 border-b border-luxury-900">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <div className="w-12 h-12 rounded-2xl bg-luxury-900 flex items-center justify-center text-luxury-400 shrink-0">
              <Sparkles size={22} />
            </div>
            <div>
              <h4 className="font-serif text-base text-luxury-100 font-normal">Handcrafted Elegance</h4>
              <p className="text-xs text-luxury-400 mt-0.5">Artisanal hand-poured candles and hand-stitched fine leather goods.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 justify-center md:justify-start">
            <div className="w-12 h-12 rounded-2xl bg-luxury-900 flex items-center justify-center text-luxury-400 shrink-0">
              <Truck size={22} />
            </div>
            <div>
              <h4 className="font-serif text-base text-luxury-100 font-normal">Complimentary Express Shipping</h4>
              <p className="text-xs text-luxury-400 mt-0.5">Free luxury boxed delivery across India on orders over ₹2,500.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 justify-center md:justify-start">
            <div className="w-12 h-12 rounded-2xl bg-luxury-900 flex items-center justify-center text-luxury-400 shrink-0">
              <RefreshCw size={22} />
            </div>
            <div>
              <h4 className="font-serif text-base text-luxury-100 font-normal">Seamless 7-Day Returns</h4>
              <p className="text-xs text-luxury-400 mt-0.5">Effortless exchange and return policy for ultimate peace of mind.</p>
            </div>
          </div>

        </div>
      </div>

      {/* Main Footer Links & Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <span className="font-serif text-2xl sm:text-3xl text-luxury-100 font-normal">
                Luminous Dreams
              </span>
              <span className="block text-[9px] tracking-[0.25em] uppercase text-luxury-400 font-sans mt-0.5">
                Maison de Luxe
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-luxury-300 leading-relaxed max-w-sm font-light">
              Luminous Dreams celebrates the beauty of thoughtful gifting, elegant accessories and little luxuries that make life brighter. Crafted for those who cherish timeless sophistication.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a 
                href="https://www.instagram.com/luminousdreams_._" 
                target="_blank" 
                rel="noreferrer" 
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-luxury-900 hover:bg-luxury-800 text-luxury-300 hover:text-luxury-100 transition-colors text-xs font-sans group"
                aria-label="Instagram @luminousdreams_._"
              >
                <Instagram size={15} className="group-hover:text-pink-400 transition-colors" />
                <span>@luminousdreams_._</span>
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer" 
                className="w-8 h-8 rounded-full bg-luxury-900 hover:bg-luxury-800 text-luxury-300 hover:text-luxury-100 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={15} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-base text-luxury-100 uppercase tracking-widest font-normal mb-4">
              Collections
            </h4>
            <ul className="space-y-2.5 text-xs text-luxury-300 font-light">
              <li>
                <Link to="/candles" className="hover:text-luxury-100 transition-colors">Luxury Scented Candles</Link>
              </li>
              <li>
                <Link to="/candles?subCategory=scented" className="hover:text-luxury-100 transition-colors">Aromatic Soy Candles</Link>
              </li>
              <li>
                <Link to="/candles?subCategory=decorative" className="hover:text-luxury-100 transition-colors">Decorative Pillar Candles</Link>
              </li>
              <li>
                <Link to="/candles?subCategory=gift" className="hover:text-luxury-100 transition-colors">Curated Candle Gift Sets</Link>
              </li>
              <li>
                <Link to="/handbags" className="hover:text-luxury-100 transition-colors">Artisanal Handbags</Link>
              </li>
              <li>
                <Link to="/handbags?subCategory=tote" className="hover:text-luxury-100 transition-colors">Italian Leather Totes</Link>
              </li>
              <li>
                <Link to="/handbags?subCategory=sling" className="hover:text-luxury-100 transition-colors">Crossbody & Slings</Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="font-serif text-base text-luxury-100 uppercase tracking-widest font-normal mb-4">
              Client Care
            </h4>
            <ul className="space-y-2.5 text-xs text-luxury-300 font-light">
              <li>
                <Link to="/orders" className="hover:text-luxury-100 transition-colors">Track Your Order</Link>
              </li>
              <li>
                <Link to="/policies?tab=shipping" className="hover:text-luxury-100 transition-colors">Shipping & Delivery</Link>
              </li>
              <li>
                <Link to="/policies?tab=returns" className="hover:text-luxury-100 transition-colors">Return & Refund Policy</Link>
              </li>
              <li>
                <Link to="/policies?tab=privacy" className="hover:text-luxury-100 transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/policies?tab=terms" className="hover:text-luxury-100 transition-colors">Terms & Conditions</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-luxury-100 transition-colors">Contact Concierge</Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-luxury-100 transition-colors text-luxury-400">Admin Portal</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div>
            <h4 className="font-serif text-base text-luxury-100 uppercase tracking-widest font-normal mb-2">
              Stay Inspired
            </h4>
            <p className="text-xs text-luxury-400 font-light mb-4">
              Receive private invitations to private sales, bespoke scents and seasonal launches.
            </p>
            {isSubscribed ? (
              <div className="flex items-center gap-2 p-3 bg-luxury-900/80 rounded-xl text-xs text-luxury-300 border border-luxury-800">
                <CheckCircle2 size={16} className="text-luxury-400 shrink-0" />
                <span>You are on our VIP guest list.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full text-xs px-4 py-3 bg-luxury-900 border border-luxury-800 rounded-xl text-luxury-100 placeholder:text-luxury-500 focus:outline-none focus:border-luxury-500 font-sans"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    aria-label="Subscribe"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-luxury-700 text-luxury-100 hover:bg-luxury-600 transition-colors"
                  >
                    <ArrowRight size={14} />
                  </button>
                </div>
                <p className="text-[10px] text-luxury-500 font-light">
                  By joining, you agree to our Privacy Policy. Unsubscribe anytime.
                </p>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Copyright, Founders Credit & Security */}
        <div className="pt-8 border-t border-luxury-900 flex flex-col md:flex-row items-center justify-between text-xs text-luxury-400 gap-4 text-center md:text-left">
          <p>© {new Date().getFullYear()} Luminous Dreams. All rights reserved.</p>

          <p className="inline-flex items-center justify-center gap-1.5 text-xs text-luxury-300">
            <span className="text-rose-500 text-sm">❤️</span>
            <span>Crafted with Love by</span>
            <span className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
              Bhawna &amp; Abhishek
            </span>
            <span>in India 🇮🇳</span>
          </p>

          <div className="flex items-center space-x-6 text-luxury-400">
            <span className="flex items-center gap-1.5 text-[11px]">
              <ShieldCheck size={14} className="text-luxury-500" />
              100% Encrypted & Safe Checkout
            </span>
          </div>
        </div>
      </div>

    </footer>
  );
};

