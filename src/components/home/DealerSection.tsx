import Link from "next/link";
import { ArrowRight, TrendingUp, Package, Headphones, Users, BadgeCheck, MapPin } from "lucide-react";

const benefits = [
  {
    icon: Package,
    title: "Full Product Range",
    desc: "Access to all 17+ SRS Agri Sciences products for your customers.",
  },
  {
    icon: TrendingUp,
    title: "Attractive Margins",
    desc: "Competitive dealer pricing with strong margins and seasonal incentives.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    desc: "Field sales team and technical support to help grow your business.",
  },
  {
    icon: BadgeCheck,
    title: "Trusted Brand",
    desc: "Sell products backed by 16+ years of farmer trust and proven efficacy.",
  },
];

export default function DealerSection() {
  return (
    <section className="py-28 bg-[#0B3D2E] relative overflow-hidden">
      {/* Texture */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1.5px 1.5px, rgba(166,255,77,0.8) 1.5px, transparent 0)",
          backgroundSize: "36px 36px",
        }}
      />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#1F7A4D]/20 rounded-full blur-[180px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#A6FF4D]/15 border border-[#A6FF4D]/25 text-[#A6FF4D] px-4 py-1.5 rounded-full text-sm font-medium mb-8">
              <Users size={13} />
              Dealer Partnership Program
            </div>

            <h2 className="font-[family-name:var(--font-manrope)] text-4xl lg:text-5xl font-bold text-white leading-[1.1] mb-6">
              Grow Your Business<br />
              <span className="gradient-text">With SRS</span>
            </h2>

            <p className="text-white/65 text-lg leading-relaxed mb-10">
              Join our 500+ strong dealer network across Telangana and Andhra Pradesh.
              Partner with a trusted agricultural brand and bring premium solutions
              to your farming community.
            </p>

            <div className="flex items-center gap-4 mb-10 p-5 glass-card rounded-2xl">
              <div className="w-12 h-12 rounded-xl bg-[#A6FF4D]/20 flex items-center justify-center shrink-0">
                <MapPin size={20} className="text-[#A6FF4D]" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm">Active Across</div>
                <div className="text-[#A6FF4D] text-lg font-[family-name:var(--font-manrope)] font-bold">
                  Telangana & Andhra Pradesh
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact?subject=dealer"
                className="btn-lime group inline-flex items-center gap-2.5 bg-[#A6FF4D] hover:bg-[#c0ff70] text-[#0B3D2E] font-bold px-8 py-4 rounded-full text-base shadow-lg"
              >
                Join Our Network
                <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 border border-white/20 hover:border-white/40 text-white font-semibold px-8 py-4 rounded-full text-base transition-all duration-200 hover:bg-white/8"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Right: Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="glass-card rounded-2xl p-6 hover:border-[#A6FF4D]/30 hover:bg-white/12 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#A6FF4D]/15 flex items-center justify-center mb-4 group-hover:bg-[#A6FF4D]/25 transition-colors">
                  <Icon size={18} className="text-[#A6FF4D]" />
                </div>
                <h3 className="font-[family-name:var(--font-manrope)] font-bold text-white text-sm mb-2">
                  {title}
                </h3>
                <p className="text-white/60 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
