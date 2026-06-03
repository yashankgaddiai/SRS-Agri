"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Shield, Sprout, FlaskConical } from "lucide-react";
import { products, type ProductCategory } from "@/lib/products";

type Tab = { id: ProductCategory | "all"; label: string; icon: React.ComponentType<{ size?: number; className?: string }> };

const tabs: Tab[] = [
  { id: "all", label: "All Products", icon: FlaskConical },
  { id: "crop-protection", label: "Crop Protection", icon: Shield },
  { id: "plant-growth", label: "Plant Growth", icon: Sprout },
  { id: "specialty", label: "Specialty", icon: FlaskConical },
];

const categoryColor: Record<string, string> = {
  "crop-protection": "#c2410c",
  "plant-growth": "#15803d",
  specialty: "#7c3aed",
};

export default function FeaturedProducts() {
  const [active, setActive] = useState<Tab["id"]>("all");

  const visible =
    active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <section className="py-28 bg-[#F7F8FA] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-[#0B3D2E]/15 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 text-[#1F7A4D] px-4 py-1.5 rounded-full text-sm font-medium mb-5 shadow-sm">
            <Sprout size={13} />
            Our Product Portfolio
          </div>
          <h2 className="font-[family-name:var(--font-manrope)] text-4xl lg:text-5xl font-bold text-[#0B3D2E] mb-4">
            Product Ecosystem
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            17 scientifically formulated products across three categories — engineered
            for maximum yield and crop health.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                active === id
                  ? "bg-[#0B3D2E] text-[#A6FF4D] shadow-lg shadow-[#0B3D2E]/20"
                  : "bg-white text-[#0B3D2E] border border-gray-200 hover:border-[#0B3D2E]/30 hover:shadow-sm"
              }`}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {visible.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="product-card group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-[#A6FF4D]/40 block shadow-sm"
            >
              {/* Image */}
              <div
                className="h-44 flex items-center justify-center relative overflow-hidden"
                style={{ backgroundColor: product.bgColor }}
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  width={150}
                  height={150}
                  className="h-36 w-auto object-contain drop-shadow-lg group-hover:scale-105 transition-transform duration-300"
                />
                <div
                  className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-xs font-semibold"
                  style={{
                    backgroundColor: `${categoryColor[product.category] || product.color}18`,
                    color: categoryColor[product.category] || product.color,
                  }}
                >
                  {product.categoryLabel}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-[family-name:var(--font-manrope)] text-base font-bold text-[#0B3D2E] mb-1.5 group-hover:text-[#1F7A4D] transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed line-clamp-2 mb-4">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#2E9E64] font-medium bg-[#F0FAF4] px-3 py-1 rounded-full">
                    View Details
                  </span>
                  <ArrowRight
                    size={14}
                    className="text-gray-300 group-hover:text-[#1F7A4D] group-hover:translate-x-1 transition-all"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <Link
            href="/products"
            className="group inline-flex items-center gap-3 bg-[#0B3D2E] hover:bg-[#1F7A4D] text-white font-bold px-9 py-4 rounded-full text-base transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            View All Products
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
