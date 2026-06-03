"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { end: 50, suffix: "+", label: "Products Formulated", sub: "Across all categories" },
  { end: 1000, suffix: "+", label: "Active Dealers", sub: "Telangana & Andhra Pradesh" },
  { end: 100000, suffix: "+", label: "Farmers Reached", sub: "Season after season" },
  { end: 95, suffix: "%", label: "Satisfaction Rate", sub: "Farmer & dealer feedback" },
  { end: 16, suffix: "+", label: "Years of Excellence", sub: "Trusted expertise" },
  { end: 3, suffix: "", label: "Product Categories", sub: "Comprehensive solutions" },
];

function CountUp({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const steps = 60;
          const increment = end / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  const display =
    end >= 1000 ? (count >= 1000 ? `${(count / 1000).toFixed(0)}K` : count) : count;

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="py-28 bg-[#121212] relative overflow-hidden">
      {/* Subtle green gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#A6FF4D]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#A6FF4D]/20 to-transparent" />
      <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-[#1F7A4D]/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-[#A6FF4D]/12 border border-[#A6FF4D]/20 text-[#A6FF4D] px-4 py-1.5 rounded-full text-sm font-medium mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A6FF4D] animate-pulse" />
            Our Impact in Numbers
          </div>
          <h2 className="font-[family-name:var(--font-manrope)] text-4xl lg:text-5xl font-bold text-white mb-4">
            Scale That Speaks for Itself
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            A decade and a half of serving India&apos;s farming community — the numbers
            reflect the trust we&apos;ve earned.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group relative p-7 rounded-2xl border border-white/6 hover:border-[#A6FF4D]/25 bg-white/3 hover:bg-white/6 transition-all duration-300 overflow-hidden"
            >
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#A6FF4D]/8 to-transparent rounded-bl-3xl" />

              <div className="text-4xl lg:text-5xl font-[family-name:var(--font-manrope)] font-extrabold text-[#A6FF4D] mb-2 group-hover:scale-105 transition-transform duration-300 origin-left">
                <CountUp end={stat.end} suffix={stat.suffix} />
              </div>
              <div className="text-white font-semibold text-sm mb-1">{stat.label}</div>
              <div className="text-white/50 text-xs">{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Bottom farm imagery strip */}
        <div className="mt-20 grid grid-cols-3 gap-4 rounded-2xl overflow-hidden opacity-50">
          {[
            "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=500&q=70",
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=500&q=70",
            "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=500&q=70",
          ].map((url, i) => (
            <div key={i} className="aspect-video rounded-xl overflow-hidden">
              <div
                className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-700"
                style={{ backgroundImage: `url('${url}')` }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
