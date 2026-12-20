import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ShieldCheck, Truck, RefreshCw, FileText, ChevronRight } from 'lucide-react';

export const PoliciesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'shipping';
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const handleTabClick = (tabKey) => {
    setActiveTab(tabKey);
    setSearchParams({ tab: tabKey });
  };

  return (
    <div className="bg-luxury-50/50 min-h-screen py-12 sm:py-20 animate-fade-in">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-luxury-500 block mb-2">
            Governance & Care
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-luxury-950 font-normal">
            Client Policies & Guarantees
          </h1>
          <div className="w-12 h-0.5 bg-luxury-400 mx-auto mt-4" />
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center justify-start sm:justify-center gap-2 border-b border-luxury-200 pb-4 mb-10 overflow-x-auto no-scrollbar px-2">
          <button
            onClick={() => handleTabClick('shipping')}
            className={`flex items-center gap-2 text-xs uppercase tracking-wider font-semibold px-4 py-2.5 rounded-full transition-all shrink-0 ${
              activeTab === 'shipping'
                ? 'bg-luxury-900 text-luxury-50 shadow-sm'
                : 'bg-white text-luxury-700 hover:bg-luxury-100'
            }`}
          >
            <Truck size={14} />
            <span>Shipping & Delivery</span>
          </button>

          <button
            onClick={() => handleTabClick('returns')}
            className={`flex items-center gap-2 text-xs uppercase tracking-wider font-semibold px-4 py-2.5 rounded-full transition-all shrink-0 ${
              activeTab === 'returns'
                ? 'bg-luxury-900 text-luxury-50 shadow-sm'
                : 'bg-white text-luxury-700 hover:bg-luxury-100'
            }`}
          >
            <RefreshCw size={14} />
            <span>Return & Refund</span>
          </button>

          <button
            onClick={() => handleTabClick('privacy')}
            className={`flex items-center gap-2 text-xs uppercase tracking-wider font-semibold px-4 py-2.5 rounded-full transition-all shrink-0 ${
              activeTab === 'privacy'
                ? 'bg-luxury-900 text-luxury-50 shadow-sm'
                : 'bg-white text-luxury-700 hover:bg-luxury-100'
            }`}
          >
            <ShieldCheck size={14} />
            <span>Privacy Policy</span>
          </button>

          <button
            onClick={() => handleTabClick('terms')}
            className={`flex items-center gap-2 text-xs uppercase tracking-wider font-semibold px-4 py-2.5 rounded-full transition-all shrink-0 ${
              activeTab === 'terms'
                ? 'bg-luxury-900 text-luxury-50 shadow-sm'
                : 'bg-white text-luxury-700 hover:bg-luxury-100'
            }`}
          >
            <FileText size={14} />
            <span>Terms of Service</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-luxury-200/80 shadow-sm text-luxury-700 font-light leading-relaxed space-y-6 text-sm">
          
          {activeTab === 'shipping' && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="font-serif text-2xl sm:text-3xl text-luxury-950 font-normal">
                Complimentary Express Shipping
              </h2>
              <p>
                At Luminous Dreams, every parcel is treated as a work of art. All scented candles are secured in shock-resistant internal honeycomb inserts, and handbags are encased in breathable cotton dust bags before being housed in our signature rigid champagne presentation gift boxes.
              </p>
              <h3 className="font-serif text-lg text-luxury-900 font-medium pt-2">
                Domestic Delivery Timelines (India)
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-xs">
                <li><strong>Metro Cities (Mumbai, Delhi NCR, Bengaluru, Chennai, Hyderabad):</strong> 2 to 3 business days.</li>
                <li><strong>Other Tier 1 & Tier 2 Cities:</strong> 3 to 5 business days.</li>
                <li><strong>Complimentary Shipping:</strong> Automatically applied to all domestic orders with a cart subtotal exceeding ₹2,500. For orders under ₹2,500, a flat shipping and luxury packaging fee of ₹199 applies.</li>
              </ul>
              <h3 className="font-serif text-lg text-luxury-900 font-medium pt-2">
                Order Tracking
              </h3>
              <p className="text-xs">
                Upon order dispatch from our Mumbai atelier, you will receive an SMS and email notification with your live tracking URL. You may also track parcels directly on our <Link to="/orders" className="underline font-medium text-luxury-900">Order History</Link> dashboard.
              </p>
            </div>
          )}

          {activeTab === 'returns' && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="font-serif text-2xl sm:text-3xl text-luxury-950 font-normal">
                7-Day Concierge Return & Exchange Policy
              </h2>
              <p>
                We stand with pride behind the quality of every single item. If your acquisition does not completely delight your senses, we offer a hassle-free 7-day return and exchange window from the date of recorded delivery.
              </p>
              <h3 className="font-serif text-lg text-luxury-900 font-medium pt-2">
                Eligibility Guidelines
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-xs">
                <li><strong>Candles:</strong> Must remain unlit, with wicks untrimmed, and housed in the original branded packaging.</li>
                <li><strong>Handbags:</strong> Must be unused, with all original leather tags, dust bags, and protective plastic coverings intact.</li>
                <li><strong>Damaged in Transit:</strong> In the rare event of transit damage, please notify us within 48 hours with a photograph at concierge@luminousdreams.com for immediate zero-cost replacement dispatch.</li>
              </ul>
              <h3 className="font-serif text-lg text-luxury-900 font-medium pt-2">
                Refund Processing
              </h3>
              <p className="text-xs">
                Once inspected by our quality artisans at our atelier, refunds are credited back to the original payment source (Cards/UPI/Bank) within 3 to 5 business days. For Cash on Delivery orders, refunds are transferred directly via NEFT/UPI.
              </p>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="font-serif text-2xl sm:text-3xl text-luxury-950 font-normal">
                Privacy & Data Sanctuary
              </h2>
              <p>
                Your trust is of sovereign importance to Luminous Dreams. We employ industry-standard 256-bit SSL encryption across every interaction, safeguarding your personal data with absolute reverence.
              </p>
              <h3 className="font-serif text-lg text-luxury-900 font-medium pt-2">
                What Information We Collect
              </h3>
              <p className="text-xs">
                We only gather details essential for processing your transactions: your name, contact phone, delivery destination, and email address. We never store credit/debit card numbers or UPI PINs on our servers; all payment transactions are handled through secure RBI-authorized payment aggregators (Razorpay).
              </p>
              <h3 className="font-serif text-lg text-luxury-900 font-medium pt-2">
                No Third-Party Data Selling
              </h3>
              <p className="text-xs">
                We will never sell, rent, or trade your personal records to third-party marketing brokers. Any emails dispatched are strictly regarding your orders or our private member newsletter if you have explicitly opted in.
              </p>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="font-serif text-2xl sm:text-3xl text-luxury-950 font-normal">
                Terms & Conditions of Service
              </h2>
              <p>
                Welcome to Luminous Dreams. By accessing or acquiring items from our web boutique, you agree to comply with our code of conduct and sales terms.
              </p>
              <h3 className="font-serif text-lg text-luxury-900 font-medium pt-2">
                Intellectual Property & Craftsmanship
              </h3>
              <p className="text-xs">
                All branding, typography, photography, product formulations, and content featured on this boutique are the intellectual property of Luminous Dreams. Reproduction without explicit written authorization is prohibited.
              </p>
              <h3 className="font-serif text-lg text-luxury-900 font-medium pt-2">
                Candle Safety Notice
              </h3>
              <p className="text-xs">
                Please practice mindful candle stewardship: always burn within sight, keep away from drafts, pets, and children, and trim wicks to 1/4 inch before each lighting to maintain clean soot-free combustion.
              </p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

