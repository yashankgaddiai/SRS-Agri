import { Shield, Leaf, FlaskConical, Award, Zap, Users } from "lucide-react";

const benefits = [
  {
    icon: Award,
    title: "Quality Assurance",
    desc: "Every product undergoes rigorous multi-stage quality control before reaching the farmer. Zero compromise on efficacy or safety.",
    accent: "#A6FF4D",
  },
  {
    icon: FlaskConical,
    title: "Research Driven",
    desc: "Formulations backed by deep agricultural science research, field trials, and continuous performance testing.",
    accent: "#A6FF4D",
  },
  {
    icon: Shield,
    title: "Reliable Protection",
    desc: "Proven crop protection solutions that work season after season across Telangana's diverse agricultural zones.",
    accent: "#A6FF4D",
  },
  {
    icon: Zap,
    title: "Fast Acting",
    desc: "Advanced formulations for rapid knockdown with long-lasting residual action, reducing the need for repeat applications.",
    accent: "#A6FF4D",
  },
  {
    icon: Leaf,
    title: "Sustainable Solutions",
    desc: "Designed to protect crop yield while minimizing environmental impact — balancing productivity with responsibility.",
    accent: "#A6FF4D",
  },
  {
    icon: Users,
    title: "Farmer Success",
    desc: "16+ years of on-ground presence, local knowledge, and a 500+ dealer network means support when you need it most.",
    accent: "#A6FF4D",
  },
];

export default function WhyChooseSRS() {
  return (
    <section className="py-28 bg-[#0B3D2E] relative overflow-hidden">
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1.5px 1.5px, rgba(166,255,77,0.8) 1.5px, transparent 0)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Glow accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1F7A4D]/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#A6FF4D]/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#A6FF4D]/15 border border-[#A6FF4D]/25 text-[#A6FF4D] px-4 py-1.5 rounded-full text-sm font-medium mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A6FF4D]" />
            Why Farmers Trust Us
          </div>
          <h2 className="font-[family-name:var(--font-manrope)] text-4xl lg:text-5xl font-bold text-white mb-4">
            Why Farmers Choose SRS
          </h2>
          <p className="text-white/65 text-lg max-w-2xl mx-auto">
            Six reasons why thousands of farmers and dealers across Telangana
            choose SRS Agri Sciences season after season.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="group glass-card rounded-2xl p-7 hover:border-[#A6FF4D]/30 hover:bg-white/12 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-[#A6FF4D]/15 flex items-center justify-center mb-5 group-hover:bg-[#A6FF4D]/25 transition-colors duration-300">
                <Icon size={22} className="text-[#A6FF4D]" />
              </div>
              <h3 className="font-[family-name:var(--font-manrope)] text-lg font-bold text-white mb-3">
                {title}
              </h3>
              <p className="text-white/65 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
