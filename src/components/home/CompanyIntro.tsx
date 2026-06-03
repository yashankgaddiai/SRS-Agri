import Link from "next/link";
import { ArrowRight, CheckCircle, Leaf, Shield, Users } from "lucide-react";

const highlights = [
  { icon: Shield, label: "16+ Years", sub: "Agri expertise" },
  { icon: Leaf, label: "Field-Proven", sub: "Tested formulas" },
  { icon: Users, label: "Farmer-First", sub: "Every decision" },
];

const points = [
  "Scientifically developed crop protection formulas",
  "Plant growth promoters proven in field conditions",
  "Specialty bio-stimulants for sustainable farming",
  "Trusted dealer network across Telangana since 2008",
];

export default function CompanyIntro() {
  return (
    <section className="py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[40%] h-full bg-gradient-to-l from-[#F7F8FA] to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Imagery */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=900&q=80')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B3D2E]/50 via-transparent to-transparent" />
            </div>

            {/* Floating stat */}
            <div className="absolute -bottom-6 -right-5 bg-white rounded-2xl shadow-2xl border border-gray-100 p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#0B3D2E] rounded-xl flex items-center justify-center">
                  <Leaf size={18} className="text-[#A6FF4D]" />
                </div>
                <div>
                  <div className="text-2xl font-[family-name:var(--font-manrope)] font-bold text-[#0B3D2E] leading-none">
                    10,000+
                  </div>
                  <div className="text-gray-400 text-xs mt-0.5">Farmers Served</div>
                </div>
              </div>
            </div>

            <div className="absolute -top-5 -left-5 bg-[#0B3D2E] rounded-2xl shadow-2xl p-5">
              <div className="text-2xl font-[family-name:var(--font-manrope)] font-bold text-[#A6FF4D] leading-none">
                Since 2008
              </div>
              <div className="text-white/50 text-xs mt-1">Trusted by farmers</div>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#0B3D2E]/6 border border-[#0B3D2E]/10 text-[#1F7A4D] px-4 py-1.5 rounded-full text-sm font-medium mb-7">
              <Leaf size={13} />
              About SRS Agri Sciences
            </div>

            <h2 className="font-[family-name:var(--font-manrope)] text-4xl lg:text-5xl font-bold text-[#0B3D2E] leading-[1.1] mb-6">
              Bringing Science to{" "}
              <span className="text-[#1F7A4D]">Every Farm</span>
            </h2>

            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              SRS Agri Sciences is headquartered in Abdullapurmet, Telangana. Founded by
              Shekhar Reddy, we deliver world-class agricultural solutions rooted in our
              tagline:{" "}
              <strong className="text-[#0B3D2E]">
                &ldquo;మన గ్రామం, మన రైతు, మన డీలర్&rdquo;
              </strong>
            </p>

            <div className="space-y-3 mb-9">
              {points.map((p) => (
                <div key={p} className="flex items-start gap-3">
                  <CheckCircle size={17} className="text-[#2E9E64] mt-0.5 shrink-0" />
                  <span className="text-gray-600 text-sm leading-relaxed">{p}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3 mb-9">
              {highlights.map(({ icon: Icon, label, sub }) => (
                <div
                  key={label}
                  className="p-4 bg-[#F7F8FA] rounded-2xl border border-gray-100 hover:border-[#0B3D2E]/20 hover:shadow-md transition-all duration-200"
                >
                  <Icon size={18} className="text-[#1F7A4D] mb-2" />
                  <div className="text-sm font-bold text-[#0B3D2E]">{label}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{sub}</div>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="group inline-flex items-center gap-2.5 bg-[#0B3D2E] hover:bg-[#1F7A4D] text-white font-semibold px-7 py-3.5 rounded-full text-sm transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Our Full Story
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
