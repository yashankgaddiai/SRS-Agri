import { FlaskConical, Microscope, Leaf, CheckCircle, Award, Zap } from "lucide-react";

const timeline = [
  {
    year: "2008",
    title: "Foundation & First Formulations",
    desc: "SRS Agri Sciences begins with rigorous field research into crop protection needs across Telangana.",
    icon: Leaf,
  },
  {
    year: "2012",
    title: "Fighter Launch",
    desc: "After extensive testing, Fighter — our flagship broad-spectrum pest control — is released to farmers.",
    icon: Zap,
  },
  {
    year: "2016",
    title: "Growth Promoter Range",
    desc: "Introduction of the plant growth portfolio: Varam, Sitara, and Dollar unlock new yield potential.",
    icon: FlaskConical,
  },
  {
    year: "2018",
    title: "Bio-Stimulant Innovation",
    desc: "ANU (Humic Acid & Seaweed) launches — bringing sustainable, root-strengthening science to farmers.",
    icon: Microscope,
  },
  {
    year: "2021",
    title: "Specialty Solutions Expansion",
    desc: "Crazy and Jawan address targeted pest challenges. 17-product portfolio now complete.",
    icon: Award,
  },
  {
    year: "2024",
    title: "Next-Generation R&D",
    desc: "Active development of new formulations with improved efficacy, reduced environmental impact.",
    icon: CheckCircle,
  },
];

const pillars = [
  { icon: FlaskConical, title: "Lab Testing", desc: "Multi-stage formulation verification" },
  { icon: Leaf, title: "Field Trials", desc: "Real farm validation before launch" },
  { icon: CheckCircle, title: "Quality Audits", desc: "Regular batch quality checks" },
  { icon: Award, title: "Compliance", desc: "All regulatory standards met" },
];

export default function ResearchSection() {
  return (
    <section className="py-28 bg-[#F7F8FA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-20">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#0B3D2E]/6 border border-[#0B3D2E]/10 text-[#1F7A4D] px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <Microscope size={13} />
              Innovation & Research
            </div>
            <h2 className="font-[family-name:var(--font-manrope)] text-4xl lg:text-5xl font-bold text-[#0B3D2E] leading-[1.1] mb-5">
              Science Behind<br />Every Product
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              From raw material sourcing to shelf-ready formulations, every SRS product
              undergoes a structured research and quality pipeline before it reaches your farm.
            </p>
          </div>

          {/* Quality pillars */}
          <div className="grid grid-cols-2 gap-4">
            {pillars.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-[#0B3D2E]/15 transition-all duration-200"
              >
                <div className="w-10 h-10 bg-[#0B3D2E] rounded-xl flex items-center justify-center mb-3">
                  <Icon size={17} className="text-[#A6FF4D]" />
                </div>
                <div className="font-bold text-[#0B3D2E] text-sm mb-1">{title}</div>
                <div className="text-gray-400 text-xs leading-relaxed">{desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <h3 className="font-[family-name:var(--font-manrope)] text-2xl font-bold text-[#0B3D2E] mb-10 text-center">
            Our Journey of Innovation
          </h3>

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-[#0B3D2E]/10 via-[#1F7A4D]/40 to-[#0B3D2E]/10" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {timeline.map(({ year, title, desc, icon: Icon }, i) => (
                <div key={year} className="relative">
                  {/* Year dot */}
                  <div className="hidden lg:flex absolute -top-2 left-6 w-4 h-4 rounded-full bg-[#A6FF4D] border-2 border-[#0B3D2E] items-center justify-center z-10" />

                  <div className="mt-0 lg:mt-10 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-[#0B3D2E]/15 transition-all duration-300 group">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 bg-[#0B3D2E]/6 rounded-xl flex items-center justify-center group-hover:bg-[#0B3D2E] transition-colors duration-200">
                        <Icon
                          size={16}
                          className="text-[#1F7A4D] group-hover:text-[#A6FF4D] transition-colors"
                        />
                      </div>
                      <span className="text-[#A6FF4D] bg-[#0B3D2E] text-xs font-bold px-2.5 py-0.5 rounded-full">
                        {year}
                      </span>
                    </div>
                    <h4 className="font-[family-name:var(--font-manrope)] font-bold text-[#0B3D2E] text-sm mb-2">
                      {title}
                    </h4>
                    <p className="text-gray-400 text-xs leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
