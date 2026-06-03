"use client";

import { useState } from "react";
import { MessageCircle, ArrowRight, CheckCircle } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-[#F7F8FA] border border-gray-100 rounded-3xl p-8 lg:p-10 text-center py-16">
        <div className="w-16 h-16 bg-[#0B3D2E] rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={28} className="text-[#A6FF4D]" />
        </div>
        <h3 className="font-[family-name:var(--font-manrope)] text-2xl font-bold text-[#0B3D2E] mb-3">
          Message Sent!
        </h3>
        <p className="text-gray-500 mb-6">
          Thank you for reaching out. We&apos;ll get back to you within 24 hours.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-[#1F7A4D] font-semibold hover:underline text-sm"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F8FA] border border-gray-100 rounded-3xl p-8 lg:p-10">
      <h3 className="font-[family-name:var(--font-manrope)] text-2xl font-bold text-[#0B3D2E] mb-2">
        Send Us a Message
      </h3>
      <p className="text-gray-500 text-sm mb-8">
        Fill in the details below and we&apos;ll get back to you within 24 hours.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wide">
              Full Name *
            </label>
            <input
              type="text"
              required
              placeholder="Your full name"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/10 outline-none text-sm bg-white transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wide">
              Phone Number *
            </label>
            <input
              type="tel"
              required
              placeholder="+91 XXXXX XXXXX"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/10 outline-none text-sm bg-white transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wide">
            Email Address
          </label>
          <input
            type="email"
            placeholder="your@email.com"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/10 outline-none text-sm bg-white transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wide">
            Subject *
          </label>
          <select
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/10 outline-none text-sm bg-white transition-all"
          >
            <option value="">Select a subject</option>
            <option value="product-inquiry">Product Inquiry</option>
            <option value="dealer">Become a Dealer</option>
            <option value="distributor">Distributor Partnership</option>
            <option value="support">Technical Support</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wide">
            Message *
          </label>
          <textarea
            required
            rows={5}
            placeholder="Tell us about your requirements, the crops you grow, or any specific questions..."
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/10 outline-none text-sm bg-white transition-all resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#0B3D2E] hover:bg-[#1F7A4D] text-white font-bold py-4 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-3"
        >
          <MessageCircle size={17} />
          Send Message
          <ArrowRight size={15} />
        </button>

        <p className="text-gray-400 text-xs text-center">
          We&apos;ll never share your information. Reply within 24 hours.
        </p>
      </form>
    </div>
  );
}
