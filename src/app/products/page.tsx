"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Shield, Sprout, FlaskConical, ArrowRight, Search } from "lucide-react";
import { products, type ProductCategory } from "@/lib/products";

type FilterId = "all" | ProductCategory;

const filters: { id: FilterId; label: string; icon: React.ComponentType<{ size?: number; className?: string }> }[] = [
  { id: "all", label: "All Products", icon: FlaskConical },
  { id: "crop-protection", label: "Crop Protection", icon: Shield },
  { id: "plant-growth", label: "Plant Growth", icon: Sprout },
  { id: "specialty", label: "Specialty", icon: FlaskConical },
];

const catColor: Record<string, string> = {
  "crop-protection": "#c2410c",
  "plant-growth": "#15803d",
  specialty: "#7c3aed",
};

const categoryIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  "crop-protection": Shield,
  "plant-growth": Sprout,
  specialty: FlaskConical,
};

export default function ProductsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [query, setQuery] = useState("");

  const visible = products.filter((p) => {
    const matchesCat = activeFilter === "all" || p.category === activeFilter;
    const matchesQuery =
      !query ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-20 bg-[#0B3D2E]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1535090745164-f7c28e2e3c35?w=1920&q=80')",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1.5px 1.5px, rgba(166,255,77,0.8) 1.5px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F7F8FA] to-transparent" />

        <div className="relative z-10 text-center px-4 py-24">
          <div className="inline-flex items-center gap-2 bg-[#A6FF4D]/15 border border-[#A6FF4D]/25 text-[#A6FF4D] px-4 py-1.5 rounded-full text-sm font-medium mb-7">
            <Sprout size={13} />
            Our Product Range
          </div>
          <h1 className="font-[family-name:var(--font-manrope)] text-5xl lg:text-7xl font-bold text-white mb-5">
            Our Products
          </h1>
          <p className="text-white/55 text-xl max-w-2xl mx-auto">
            17 scientifically formulated products for crop protection, plant growth,
            and specialty agricultural needs.
          </p>
        </div>
      </section>

      {/* Explorer */}
      <section className="py-20 bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search + Filters */}
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between mb-12">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/10 rounded-full text-sm text-[#0B3D2E] placeholder-gray-400 outline-none transition-all"
              />
            </div>

            {/* Category filters */}
            <div className="flex flex-wrap gap-2.5">
              {filters.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveFilter(id)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                    activeFilter === id
                      ? "bg-[#0B3D2E] text-[#A6FF4D] shadow-lg shadow-[#0B3D2E]/15"
                      : "bg-white text-[#0B3D2E] border border-gray-200 hover:border-[#0B3D2E]/30 hover:shadow-sm"
                  }`}
                >
                  <Icon size={13} />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Count */}
          <p className="text-gray-500 text-sm mb-8">
            Showing <strong className="text-[#0B3D2E]">{visible.length}</strong> of{" "}
            {products.length} products
          </p>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {visible.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="product-card group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-[#A6FF4D]/40 block shadow-sm"
              >
                <div
                  className="h-48 flex items-center justify-center relative overflow-hidden"
                  style={{ backgroundColor: product.bgColor }}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={160}
                    height={160}
                    className="h-40 w-auto object-contain drop-shadow-lg group-hover:scale-105 transition-transform duration-300"
                  />
                  <div
                    className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1 border"
                    style={{
                      backgroundColor: `${catColor[product.category] || product.color}18`,
                      borderColor: `${catColor[product.category] || product.color}30`,
                      color: catColor[product.category] || product.color,
                    }}
                  >
                    {(() => {
                      const Icon = categoryIcons[product.category];
                      return Icon ? <Icon size={11} /> : null;
                    })()}
                    {product.categoryLabel}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-[family-name:var(--font-manrope)] text-base font-bold text-[#0B3D2E] mb-1.5 group-hover:text-[#1F7A4D] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">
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

          {visible.length === 0 && (
            <div className="text-center py-20">
              <div className="text-gray-300 text-5xl mb-4">🌱</div>
              <p className="text-gray-500 text-lg">No products match your search.</p>
              <button
                onClick={() => { setQuery(""); setActiveFilter("all"); }}
                className="mt-4 text-[#1F7A4D] font-medium hover:underline text-sm"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0B3D2E]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-[family-name:var(--font-manrope)] text-3xl lg:text-4xl font-bold text-white mb-4">
            Need Product Guidance?
          </h2>
          <p className="text-white/60 text-lg mb-10">
            Our team can help you choose the right products for your specific crops and challenges.
          </p>
          <Link
            href="/contact"
            className="btn-lime inline-flex items-center gap-3 bg-[#A6FF4D] hover:bg-[#c0ff70] text-[#0B3D2E] font-bold px-9 py-4 rounded-full transition-all shadow-lg hover:shadow-xl"
          >
            Get Product Recommendation →
          </Link>
        </div>
      </section>
    </>
  );
}
