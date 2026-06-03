"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Ramaiah Goud",
    role: "Paddy Farmer",
    location: "Nalgonda, Telangana",
    text: "Fighter and Dollar from SRS have completely changed how I protect my paddy crop. My yield improved by at least 20% this season. I recommend these products to every farmer in our village.",
    rating: 5,
    crop: "Paddy / Rice",
    initial: "R",
    color: "#0B3D2E",
  },
  {
    name: "Suresh Kumar",
    role: "Dealer Partner",
    location: "Hyderabad, Telangana",
    text: "I've been a dealer for SRS products for over 8 years. The company's support, product quality, and farmer trust is unmatched. My customers come back every season asking for SRS products by name.",
    rating: 5,
    crop: "Dealer, 8 years",
    initial: "S",
    color: "#1F7A4D",
  },
  {
    name: "Venkat Reddy",
    role: "Cotton & Chilli Farmer",
    location: "Warangal, Telangana",
    text: "Dharma and Hit-Man are my go-to products for cotton and chilli crops. The sucking pest control is excellent and I've noticed much healthier plants with better yield quality this year.",
    rating: 5,
    crop: "Cotton & Chilli",
    initial: "V",
    color: "#2E9E64",
  },
  {
    name: "Krishnaiah Naidu",
    role: "Vegetable Farmer",
    location: "Mahbubnagar, Telangana",
    text: "ANU bio-stimulant has transformed my root system development. After using it for two seasons, I've significantly reduced my fertilizer use while achieving better crop health and marketable yield.",
    rating: 5,
    crop: "Vegetables",
    initial: "K",
    color: "#0B3D2E",
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const total = testimonials.length;

  const prev = () => setIdx((i) => (i - 1 + total) % total);
  const next = useCallback(() => setIdx((i) => (i + 1) % total), [total]);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const t = testimonials[idx];

  return (
    <section className="py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#F7F8FA] rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#0B3D2E]/5 border border-[#0B3D2E]/10 text-[#1F7A4D] px-4 py-1.5 rounded-full text-sm font-medium mb-5">
            <Star size={13} />
            Farmer Success Stories
          </div>
          <h2 className="font-[family-name:var(--font-manrope)] text-4xl lg:text-5xl font-bold text-[#0B3D2E] mb-4">
            What Farmers Are Saying
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Real stories from the farmers and dealers who trust SRS Agri Sciences
            to protect and grow their livelihoods.
          </p>
        </div>

        {/* Testimonial card */}
        <div className="max-w-3xl mx-auto">
          <div className="relative bg-[#F7F8FA] rounded-3xl p-9 lg:p-12 border border-gray-100 shadow-xl">
            {/* Quote icon */}
            <div className="w-12 h-12 bg-[#0B3D2E] rounded-xl flex items-center justify-center mb-8">
              <Quote size={20} className="text-[#A6FF4D]" />
            </div>

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} size={16} className="text-[#A6FF4D] fill-[#A6FF4D]" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="text-[#0B3D2E] text-xl lg:text-2xl leading-relaxed font-medium mb-10">
              &ldquo;{t.text}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md"
                  style={{ backgroundColor: t.color }}
                >
                  {t.initial}
                </div>
                <div>
                  <div className="font-[family-name:var(--font-manrope)] font-bold text-[#0B3D2E]">
                    {t.name}
                  </div>
                  <div className="text-gray-500 text-sm">{t.role}</div>
                  <div className="text-[#1F7A4D] text-xs font-medium">{t.location}</div>
                </div>
              </div>
              <div className="text-xs font-semibold bg-[#0B3D2E]/6 text-[#0B3D2E] px-3 py-1.5 rounded-full">
                Crop: {t.crop}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 px-2">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    i === idx ? "bg-[#0B3D2E] w-6" : "bg-gray-200 hover:bg-gray-300"
                  }`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-11 h-11 rounded-full border border-gray-200 hover:border-[#0B3D2E] hover:bg-[#0B3D2E] hover:text-white text-gray-400 flex items-center justify-center transition-all duration-200"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="w-11 h-11 rounded-full bg-[#0B3D2E] hover:bg-[#1F7A4D] text-[#A6FF4D] flex items-center justify-center transition-all duration-200 shadow-md"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
