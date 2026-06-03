import Link from "next/link";
import { ArrowRight, Phone, Mail } from "lucide-react";

export default function InquiryCTA() {
  return (
    <section className="py-28 bg-white relative overflow-hidden">
      {/* Layered background */}
      <div className="absolute inset-0 bg-cover bg-center opacity-5" style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=60')",
      }} />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B3D2E]/3 via-transparent to-[#A6FF4D]/5" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[#0B3D2E]/6 border border-[#0B3D2E]/10 text-[#1F7A4D] px-4 py-1.5 rounded-full text-sm font-medium mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2E9E64] animate-pulse" />
          Ready to Get Started?
        </div>

        <h2 className="font-[family-name:var(--font-manrope)] text-5xl lg:text-6xl font-bold text-[#0B3D2E] leading-[1.05] mb-6">
          Ready to Grow With<br />
          <span className="gradient-text">SRS Agri Sciences?</span>
        </h2>

        <p className="text-gray-500 text-xl leading-relaxed max-w-2xl mx-auto mb-12">
          Whether you&apos;re a farmer looking for the right solution, or a dealer exploring
          partnership opportunities — we&apos;re here to help.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-14">
          <Link
            href="/contact"
            className="btn-lime group inline-flex items-center justify-center gap-3 bg-[#0B3D2E] hover:bg-[#1F7A4D] text-white font-bold px-9 py-4.5 rounded-full text-base shadow-xl hover:shadow-2xl transition-all duration-200"
            style={{ paddingTop: "1.125rem", paddingBottom: "1.125rem" }}
          >
            Contact Our Team
            <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/products"
            className="group inline-flex items-center justify-center gap-3 bg-[#A6FF4D] hover:bg-[#c0ff70] text-[#0B3D2E] font-bold px-9 rounded-full text-base shadow-lg hover:shadow-xl transition-all duration-200"
            style={{ paddingTop: "1.125rem", paddingBottom: "1.125rem" }}
          >
            Browse Products
            <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Quick contact strip */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 pt-8 border-t border-gray-100">
          <a
            href="tel:+917416690505"
            className="inline-flex items-center gap-3 text-[#0B3D2E] hover:text-[#1F7A4D] transition-colors group"
          >
            <div className="w-9 h-9 rounded-full bg-[#0B3D2E]/6 flex items-center justify-center group-hover:bg-[#0B3D2E] transition-colors">
              <Phone size={15} className="text-[#0B3D2E] group-hover:text-[#A6FF4D] transition-colors" />
            </div>
            <span className="font-semibold text-sm">+91 74166 90505</span>
          </a>
          <div className="hidden sm:block w-px h-5 bg-gray-200" />
          <a
            href="mailto:srsagrisciences@gmail.com"
            className="inline-flex items-center gap-3 text-[#0B3D2E] hover:text-[#1F7A4D] transition-colors group"
          >
            <div className="w-9 h-9 rounded-full bg-[#0B3D2E]/6 flex items-center justify-center group-hover:bg-[#0B3D2E] transition-colors">
              <Mail size={15} className="text-[#0B3D2E] group-hover:text-[#A6FF4D] transition-colors" />
            </div>
            <span className="font-semibold text-sm">srsagrisciences@gmail.com</span>
          </a>
        </div>
      </div>
    </section>
  );
}
