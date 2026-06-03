const badges = [
  "🌾 Fighter — Pest Control",
  "🌿 Roxx — Crop Shield",
  "💧 Dollar — Paddy Specialist",
  "🌱 ANU — Bio Stimulant",
  "🦁 Naga 999 — Ultra Strength",
  "⚡ Crazy — Maize Specialist",
  "🌟 Sitara — Growth Booster",
  "🏆 Supreme — Dual Action",
  "🛡 Dharma — Field Proven",
  "💚 Alex — Thrip Control",
  "🌻 Varam — Flowering Plus",
  "🔥 Hit-Man — Sucking Pests",
];

const trustedItems = [
  "Trusted by 10,000+ Farmers",
  "500+ Dealer Network",
  "Telangana & Andhra Pradesh",
  "16+ Years of Excellence",
  "Research Backed Formulas",
  "Quality Tested Products",
];

export default function TrustedBy() {
  const doubled = [...badges, ...badges];
  const trustedDoubled = [...trustedItems, ...trustedItems];

  return (
    <section className="py-10 bg-[#F7F8FA] border-y border-gray-100 overflow-hidden">
      {/* Product marquee */}
      <div className="relative overflow-hidden mb-3">
        <div className="marquee-track flex gap-5 whitespace-nowrap">
          {doubled.map((item, i) => (
            <div
              key={i}
              className="inline-flex items-center gap-2 bg-white border border-gray-100 text-[#0B3D2E] text-sm font-medium px-5 py-2.5 rounded-full shadow-sm shrink-0"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Trust marquee — reverse direction */}
      <div className="relative overflow-hidden">
        <div
          className="marquee-track flex gap-5 whitespace-nowrap"
          style={{ animationDirection: "reverse", animationDuration: "25s" }}
        >
          {trustedDoubled.map((item, i) => (
            <div
              key={i}
              className="inline-flex items-center gap-2 bg-[#0B3D2E] text-[#A6FF4D] text-sm font-semibold px-5 py-2.5 rounded-full shrink-0"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#A6FF4D]" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
