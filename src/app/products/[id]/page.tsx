import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  CheckCircle,
  Package,
  FlaskConical,
  Leaf,
  Download,
  MessageCircle,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { products, getProductById } from "@/lib/products";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} | SRS Agri Sciences`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Link href="/" className="hover:text-[#1F7A4D] transition-colors">Home</Link>
            <ChevronRight size={13} />
            <Link href="/products" className="hover:text-[#1F7A4D] transition-colors">Products</Link>
            <ChevronRight size={13} />
            <span className="text-[#0B3D2E] font-semibold">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Hero */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            {/* Product visual */}
            <div className="relative sticky top-28">
              <div
                className="aspect-square max-h-[50vh] lg:max-h-none rounded-3xl flex items-center justify-center shadow-xl overflow-hidden"
                style={{ backgroundColor: product.bgColor }}
              >
                <Image
                  src={product.image}
                  alt={`${product.name} - ${product.categoryLabel} by SRS Agri Sciences`}
                  width={420}
                  height={420}
                  className="w-4/5 h-4/5 object-contain drop-shadow-2xl"
                  priority
                />
              </div>
              <div
                className="absolute top-5 left-5 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold shadow-md"
                style={{
                  backgroundColor: `${product.color}15`,
                  color: product.color,
                }}
              >
                <FlaskConical size={13} />
                {product.categoryLabel}
              </div>
            </div>

            {/* Product info */}
            <div className="py-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-gray-400 hover:text-[#1F7A4D] text-sm mb-8 transition-colors"
              >
                <ArrowLeft size={13} />
                Back to Products
              </Link>

              <h1 className="font-[family-name:var(--font-manrope)] text-5xl lg:text-6xl font-bold text-[#0B3D2E] mb-3">
                {product.name}
              </h1>
              <p className="text-[#2E9E64] font-medium text-base mb-5 leading-relaxed italic">
                {product.tagline}
              </p>
              <p className="text-gray-500 text-lg leading-relaxed mb-9">
                {product.description}
              </p>

              {/* Benefits */}
              <div className="space-y-3 mb-9">
                <h3 className="font-bold text-[#0B3D2E] text-xs uppercase tracking-[0.1em] mb-4">
                  Key Benefits
                </h3>
                {product.benefits.slice(0, 3).map((b) => (
                  <div key={b} className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-[#2E9E64] mt-0.5 shrink-0" />
                    <span className="text-gray-600 text-sm leading-relaxed">{b}</span>
                  </div>
                ))}
              </div>

              {/* Packaging */}
              <div className="flex flex-wrap gap-2 mb-9">
                {product.packaging.map((pkg) => (
                  <span
                    key={pkg}
                    className="flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-full border"
                    style={{
                      borderColor: `${product.color}30`,
                      color: product.color,
                      backgroundColor: `${product.color}06`,
                    }}
                  >
                    <Package size={11} />
                    {pkg}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href={`/contact?product=${product.name}`}
                  className="inline-flex items-center justify-center gap-3 bg-[#0B3D2E] hover:bg-[#1F7A4D] text-white font-bold px-7 py-4 rounded-full transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  <MessageCircle size={17} />
                  Inquire About {product.name}
                </Link>
                <span
                  className="inline-flex items-center justify-center gap-3 bg-gray-100 text-gray-400 border border-gray-200 font-semibold px-7 py-4 rounded-full cursor-not-allowed relative"
                  title="Brochure coming soon"
                >
                  <Download size={17} />
                  Brochure Coming Soon
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed info */}
      <section className="py-20 bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* All Benefits */}
            <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#0B3D2E]/5 rounded-xl flex items-center justify-center">
                  <CheckCircle size={18} className="text-[#2E9E64]" />
                </div>
                <h3 className="font-[family-name:var(--font-manrope)] font-bold text-[#0B3D2E]">
                  All Benefits
                </h3>
              </div>
              <div className="space-y-3">
                {product.benefits.map((b) => (
                  <div key={b} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#A6FF4D] flex items-center justify-center mt-0.5 shrink-0">
                      <span className="text-[#0B3D2E] text-[10px] font-bold">✓</span>
                    </div>
                    <span className="text-gray-600 text-sm leading-relaxed">{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Usage */}
            <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#0B3D2E]/5 rounded-xl flex items-center justify-center">
                  <Leaf size={18} className="text-[#1F7A4D]" />
                </div>
                <h3 className="font-[family-name:var(--font-manrope)] font-bold text-[#0B3D2E]">
                  Usage Instructions
                </h3>
              </div>
              <div className="space-y-5">
                <div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.12em] mb-2">
                    Application Method
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{product.usage}</p>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.12em] mb-2">
                    Suitable Crops
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{product.crops}</p>
                </div>
              </div>
            </div>

            {/* Dosage & Packaging */}
            <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#0B3D2E]/5 rounded-xl flex items-center justify-center">
                  <Package size={18} className="text-[#0B3D2E]" />
                </div>
                <h3 className="font-[family-name:var(--font-manrope)] font-bold text-[#0B3D2E]">
                  Dosage & Packaging
                </h3>
              </div>
              <div className="space-y-5">
                <div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.12em] mb-2">
                    Recommended Dosage
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{product.dosage}</p>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.12em] mb-2">
                    Available Pack Sizes
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.packaging.map((pkg) => (
                      <span
                        key={pkg}
                        className="text-xs px-3 py-1.5 rounded-full font-semibold"
                        style={{
                          backgroundColor: `${product.color}10`,
                          color: product.color,
                        }}
                      >
                        {pkg}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry form */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-[family-name:var(--font-manrope)] text-3xl font-bold text-[#0B3D2E] mb-3">
              Inquire About {product.name}
            </h2>
            <p className="text-gray-400">
              Fill in the form below and we&apos;ll get back to you within 24 hours.
            </p>
          </div>

          <div className="bg-[#F7F8FA] border border-gray-100 rounded-3xl p-8">
            <form className="space-y-5">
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
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/10 outline-none text-sm bg-white transition-all"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wide">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/10 outline-none text-sm bg-white transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wide">
                    Product
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={product.name}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-500 cursor-not-allowed"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wide">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your crop, farm size, and specific requirements..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/10 outline-none text-sm bg-white transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#0B3D2E] hover:bg-[#1F7A4D] text-white font-bold py-4 rounded-xl transition-all shadow-md hover:shadow-lg"
              >
                Submit Inquiry →
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="py-20 bg-[#F7F8FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-[family-name:var(--font-manrope)] text-2xl font-bold text-[#0B3D2E]">
                Related Products
              </h2>
              <Link
                href="/products"
                className="text-[#1F7A4D] hover:text-[#0B3D2E] text-sm font-medium inline-flex items-center gap-1 transition-colors"
              >
                View all <ArrowRight size={13} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.id}`}
                  className="product-card group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-[#A6FF4D]/40 block shadow-sm"
                >
                  <div
                    className="h-36 flex items-center justify-center overflow-hidden"
                    style={{ backgroundColor: p.bgColor }}
                  >
                    <Image
                      src={p.image}
                      alt={`${p.name} - ${p.categoryLabel} by SRS Agri Sciences`}
                      width={120}
                      height={120}
                      className="h-28 w-auto object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-[family-name:var(--font-manrope)] font-bold text-[#0B3D2E] group-hover:text-[#1F7A4D] transition-colors">
                      {p.name}
                    </h3>
                    <p className="text-gray-400 text-xs mt-1 line-clamp-2">{p.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
