"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

const stats = [
  { value: "17+",   label: "Products" },
  { value: "500+",  label: "Dealers"  },
  { value: "10K+",  label: "Farmers"  },
  { value: "16+",   label: "Years"    },
];

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B3D2E]">
      {/* Background Image with Dark Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=80')",
        }}
      />
      {/* Dark overlay with brand color to protect text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B3D2E]/95 via-[#0B3D2E]/80 to-[#0B3D2E]/95" />

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1.5px 1.5px, rgba(166,255,77,0.8) 1.5px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#1F7A4D]/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-[#A6FF4D]/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Content wrapper — pt accounts for fixed navbar */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 text-center">
        <div
          className={`transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 bg-[#A6FF4D]/15 border border-[#A6FF4D]/25 text-[#A6FF4D] px-4 py-2 rounded-full text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-[#A6FF4D] animate-pulse" />
            Advanced Agricultural Solutions — Telangana
          </div>

          {/* Headline */}
          <h1 className="font-[family-name:var(--font-manrope)] text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-8">
            Protecting Crops.<br />
            <span className="gradient-text">Empowering Farmers.</span>
          </h1>

          {/* Subtext */}
          <p className="text-white/85 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
            Advanced agricultural solutions engineered to maximize yield, improve
            crop health, and support sustainable farming across Telangana.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
            <Link
              href="/products"
              className="btn-lime group inline-flex items-center gap-2.5 bg-[#A6FF4D] hover:bg-[#c0ff70] text-[#0B3D2E] font-bold px-8 py-3.5 rounded-full text-base shadow-lg"
            >
              Explore Products
              <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/18 backdrop-blur-sm text-white border border-white/20 hover:border-white/35 font-semibold px-8 py-3.5 rounded-full text-base transition-all duration-200"
            >
              Become a Dealer
              <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>

          {/* Stats strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-0 sm:divide-x sm:divide-white/10 max-w-3xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="sm:px-5">
                <div className="text-2xl sm:text-3xl font-[family-name:var(--font-manrope)] font-bold text-[#A6FF4D]">
                  {s.value}
                </div>
                <div className="text-white/60 text-xs mt-1 tracking-wide uppercase">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/30 flex flex-col items-center gap-1.5 hover:text-white/60 transition-colors"
        onClick={() => window.scrollBy({ top: window.innerHeight, behavior: "smooth" })}
      >
        <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </button>
    </section>
  );
}
