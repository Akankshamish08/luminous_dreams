import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, Sparkles, Instagram } from 'lucide-react';
import { submitContactInquiry } from '../firebase/subscriberService';
import toast from 'react-hot-toast';

export const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please complete all required fields.');
      return;
    }
    setLoading(true);
    try {
      await submitContactInquiry(formData);
      setSubmitted(true);
      toast.success('Your message has been received by our concierge.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'General Inquiry',
        message: ''
      });
    } catch (e) {
      toast.error('Failed to submit message.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-luxury-50/50 min-h-screen py-12 sm:py-20 animate-fade-in">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-luxury-500 block mb-2">
            Client Concierge
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-luxury-950 font-normal">
            Connect With Us
          </h1>
          <p className="text-sm sm:text-base text-luxury-600 font-light mt-3 max-w-md mx-auto">
            Whether for bespoke gifting recommendations, order assistance or wholesale partnerships, our team is at your service.
          </p>
          <div className="w-12 h-0.5 bg-luxury-400 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Contact Information & Concierge Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-8 border border-luxury-200/80 shadow-sm space-y-6">
              
              <h3 className="font-serif text-2xl text-luxury-950 font-medium pb-4 border-b border-luxury-100">
                Concierge Hours
              </h3>

              <div className="space-y-5 text-xs text-luxury-700">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-luxury-100 text-luxury-600 flex items-center justify-center shrink-0">
                    <Mail size={16} />
                  </div>
                  <div>
                    <p className="font-semibold text-luxury-900 uppercase text-[10px] tracking-wider">Email Concierge</p>
                    <p className="text-sm font-serif text-luxury-800 mt-0.5">concierge@luminousdreams.com</p>
                    <p className="text-luxury-400 mt-0.5">Responses within 4-6 business hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-luxury-100 text-luxury-600 flex items-center justify-center shrink-0">
                    <Phone size={16} />
                  </div>
                  <div>
                    <p className="font-semibold text-luxury-900 uppercase text-[10px] tracking-wider">Direct Line & WhatsApp</p>
                    <p className="text-sm font-serif text-luxury-800 mt-0.5">+91 (022) 8921-7000</p>
                    <p className="text-luxury-400 mt-0.5">Mon to Sat, 10:00 AM – 7:00 PM IST</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-luxury-100 text-luxury-600 flex items-center justify-center shrink-0">
                    <Instagram size={16} />
                  </div>
                  <div>
                    <p className="font-semibold text-luxury-900 uppercase text-[10px] tracking-wider">Instagram Official</p>
                    <a
                      href="https://www.instagram.com/luminousdreams_._"
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-serif text-luxury-800 hover:text-luxury-950 underline underline-offset-4 mt-0.5 block"
                    >
                      @luminousdreams_._
                    </a>
                    <p className="text-luxury-400 mt-0.5">DM for custom orders, hampers & daily rituals</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-luxury-100 text-luxury-600 flex items-center justify-center shrink-0">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <p className="font-semibold text-luxury-900 uppercase text-[10px] tracking-wider">Maison Atelier</p>
                    <p className="text-luxury-800 mt-0.5">42 Heritage Boulevard, Bandra West</p>
                    <p className="text-luxury-500">Mumbai, Maharashtra 400050, India</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Private Gifting Note */}
            <div className="p-6 rounded-3xl bg-luxury-900 text-luxury-100 shadow-lg space-y-2">
              <span className="text-[10px] uppercase tracking-widest text-luxury-400 font-semibold block">
                Corporate & Wedding Gifting
              </span>
              <h4 className="font-serif text-lg text-white">Custom Candle Scents & Leather Stamping</h4>
              <p className="text-xs text-luxury-300 font-light leading-relaxed">
                Planning wedding favors or VIP executive hampers? Our fragrance master collaborates with you for private label creations.
              </p>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-luxury-200/80 shadow-sm">
            <h3 className="font-serif text-2xl text-luxury-950 font-normal mb-2">
              Send an Inquiry
            </h3>
            <p className="text-xs text-luxury-500 font-light mb-8">
              We welcome your inquiries, requests, and reflections.
            </p>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-luxury-50 border border-luxury-200 text-center space-y-3 animate-fade-in">
                <CheckCircle2 size={36} className="text-emerald-600 mx-auto" />
                <h4 className="font-serif text-2xl text-luxury-900">Message Delivered</h4>
                <p className="text-xs text-luxury-600 font-light max-w-sm mx-auto">
                  Thank you for reaching out. A dedicated brand advisor will reply to your registered email address shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-luxury-outline rounded-xl text-xs py-2 px-4 mt-2"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      placeholder="e.g. Maya Patel"
                      className="w-full text-xs p-3 rounded-xl border border-luxury-300 focus:outline-none focus:border-luxury-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      placeholder="maya@example.com"
                      className="w-full text-xs p-3 rounded-xl border border-luxury-300 focus:outline-none focus:border-luxury-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full text-xs p-3 rounded-xl border border-luxury-300 focus:outline-none focus:border-luxury-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                      Topic
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full text-xs p-3 rounded-xl border border-luxury-300 focus:outline-none focus:border-luxury-600 cursor-pointer"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Order Status & Delivery">Order Status & Delivery</option>
                      <option value="Bespoke Gifting & Bulk Orders">Bespoke Gifting & Bulk Orders</option>
                      <option value="Product Care & Fragrances">Product Care & Fragrances</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">
                    Your Message *
                  </label>
                  <textarea
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    placeholder="Tell us how we may assist you..."
                    className="w-full text-xs p-3 rounded-xl border border-luxury-300 focus:outline-none focus:border-luxury-600"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-luxury rounded-xl py-3.5 flex items-center justify-center gap-2 shadow-md hover:shadow-luxury disabled:opacity-50"
                >
                  <Send size={15} />
                  <span>{loading ? 'Transmitting Message...' : 'Transmit Inquiry'}</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
