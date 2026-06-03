import type { Metadata } from "next";
import { Leaf, Shield, Award, Zap, Users, Heart, CheckCircle } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | SRS Agri Sciences",
  description:
    "Learn about SRS Agri Sciences — our mission, vision, values, and commitment to empowering farmers across Telangana.",
};

const values = [
  { icon: Shield, title: "Integrity", desc: "Honest, transparent business practices in everything we do.", color: "#0B3D2E" },
  { icon: Award, title: "Quality", desc: "Uncompromising quality standards in formulation, testing, and delivery.", color: "#1F7A4D" },
  { icon: Zap, title: "Innovation", desc: "Constantly researching and developing better agricultural solutions.", color: "#2E9E64" },
  { icon: Leaf, title: "Sustainability", desc: "Protecting crops while preserving the environment for future generations.", color: "#0B3D2E" },
  { icon: Heart, title: "Farmer Success", desc: "Every decision we make starts with: how does this help the farmer?", color: "#1F7A4D" },
  { icon: Users, title: "Community", desc: "Building a network of farmers, dealers, and partners for collective growth.", color: "#2E9E64" },
];

const team = [
  {
    name: "Shekhar Reddy",
    role: "Founder & Managing Director",
    bio: "With over 16 years in agriculture, Shekhar Reddy founded SRS Agri Sciences with a vision to bring world-class crop protection solutions to Telangana farmers at accessible prices.",
    initial: "SR",
  },
  {
    name: "Agricultural Expert",
    role: "Head of Product Development",
    bio: "Our product development team brings deep expertise in agrochemistry and crop science, ensuring every SRS formulation meets the highest standards of efficacy and safety.",
    initial: "AE",
  },
  {
    name: "Field Operations",
    role: "Dealer Relations Manager",
    bio: "Managing our growing network of 500+ dealers across Telangana, ensuring product availability and providing ongoing support to our distribution partners.",
    initial: "FO",
  },
];

const milestones = [
  { year: "2008", event: "SRS Agri Sciences founded in Abdullapurmet, Telangana" },
  { year: "2012", event: "Launched first crop protection product — Fighter" },
  { year: "2015", event: "Expanded dealer network to 100+ partners across Telangana" },
  { year: "2018", event: "Introduced bio-stimulant range including ANU (Humic Acid & Seaweed)" },
  { year: "2020", event: "Reached 5,000+ farmers served milestone" },
  { year: "2024", event: "17-product portfolio serving 10,000+ farmers and 500+ dealers" },
];

const qualityPoints = [
  "Raw material quality testing before production",
  "Multi-stage formulation verification",
  "Field trial validation before market launch",
  "Regular batch quality audits",
  "Compliance with agricultural chemical regulations",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden pt-20 bg-[#0B3D2E]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1920&q=80')",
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
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />

        <div className="relative z-10 text-center px-4 py-24">
          <div className="inline-flex items-center gap-2 bg-[#A6FF4D]/15 border border-[#A6FF4D]/25 text-[#A6FF4D] px-4 py-1.5 rounded-full text-sm font-medium mb-7">
            <Leaf size={13} />
            Our Story
          </div>
          <h1 className="font-[family-name:var(--font-manrope)] text-5xl lg:text-7xl font-bold text-white mb-5">
            About SRS Agri Sciences
          </h1>
          <p className="text-white/65 text-xl max-w-2xl mx-auto">
            16+ years of serving Telangana&apos;s farming community with trusted,
            science-backed agricultural solutions.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#0B3D2E]/5 border border-[#0B3D2E]/10 text-[#1F7A4D] px-4 py-1.5 rounded-full text-sm font-medium mb-7">
                <Leaf size={13} />
                Who We Are
              </div>
              <h2 className="font-[family-name:var(--font-manrope)] text-4xl lg:text-5xl font-bold text-[#0B3D2E] leading-[1.1] mb-6">
                Bringing Technology<br />to Agriculture
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-5">
                SRS Agri Sciences is an agricultural solutions company headquartered in
                Abdullapurmet, R.R. District, Telangana. Founded by Shekhar Reddy, we have
                grown from a single-product company into a comprehensive agricultural
                solutions provider trusted by thousands of farmers.
              </p>
              <p className="text-gray-500 leading-relaxed mb-5">
                Our product portfolio spans crop protection formulations, plant growth
                promoters, and specialty agricultural products — each scientifically
                developed and rigorously tested before reaching the farmer&apos;s hands.
              </p>
              <p className="text-gray-500 leading-relaxed">
                We are guided by our tagline:{" "}
                <strong className="text-[#0B3D2E]">
                  మన గ్రామం, మన రైతు, మన డీలర్
                </strong>{" "}
                — reflecting our deep commitment to local farming communities.
              </p>
            </div>

            <div className="space-y-5">
              <div className="p-8 bg-[#0B3D2E] rounded-2xl text-white">
                <div className="w-10 h-10 bg-[#A6FF4D]/20 rounded-xl flex items-center justify-center mb-5">
                  <Shield size={20} className="text-[#A6FF4D]" />
                </div>
                <h3 className="font-[family-name:var(--font-manrope)] text-lg font-bold mb-3">
                  Our Mission
                </h3>
                <p className="text-white/65 leading-relaxed text-sm">
                  To deliver reliable, effective, and accessible agricultural solutions that
                  improve crop productivity, protect farmer livelihoods, and support
                  sustainable agriculture across Telangana and beyond.
                </p>
              </div>

              <div className="p-8 bg-[#F7F8FA] border border-gray-100 rounded-2xl">
                <div className="w-10 h-10 bg-[#0B3D2E]/8 rounded-xl flex items-center justify-center mb-5">
                  <Leaf size={20} className="text-[#1F7A4D]" />
                </div>
                <h3 className="font-[family-name:var(--font-manrope)] text-lg font-bold text-[#0B3D2E] mb-3">
                  Our Vision
                </h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  To be the most trusted agricultural solutions brand in Telangana — where
                  every farmer knows that SRS stands for quality, reliability, and genuine
                  care for their farming success.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-28 bg-[#F7F8FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-[family-name:var(--font-manrope)] text-4xl font-bold text-[#0B3D2E] mb-4">
              Our Journey
            </h2>
            <p className="text-gray-400 text-lg">
              From a single product to a comprehensive agricultural solutions brand
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-0.5 bg-[#0B3D2E]/12 lg:-translate-x-0.5" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className={`flex gap-6 lg:gap-0 items-start ${
                    i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  <div
                    className={`lg:w-1/2 ${
                      i % 2 === 0 ? "lg:pr-12 lg:text-right" : "lg:pl-12"
                    } pl-14 lg:pl-0`}
                  >
                    <div
                      className={`p-5 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:border-[#0B3D2E]/15 transition-all duration-200 ${
                        i % 2 === 0 ? "lg:ml-auto" : ""
                      }`}
                    >
                      <div className="text-[#A6FF4D] bg-[#0B3D2E] inline-block font-bold text-xs px-2.5 py-0.5 rounded-full mb-2">
                        {m.year}
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{m.event}</p>
                    </div>
                  </div>
                  <div className="absolute left-3 lg:left-1/2 lg:-translate-x-1/2 w-6 h-6 bg-[#0B3D2E] border-[3px] border-[#A6FF4D] rounded-full mt-4" />
                  <div className="hidden lg:block lg:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-28 bg-[#0B3D2E] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1.5px 1.5px, rgba(166,255,77,0.8) 1.5px, transparent 0)",
            backgroundSize: "36px 36px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-[family-name:var(--font-manrope)] text-4xl font-bold text-white mb-4">
              Our Core Values
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              The principles that guide every product we make and every relationship we build.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="group glass-card rounded-2xl p-7 hover:border-[#A6FF4D]/30 hover:bg-white/12 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#A6FF4D]/15 flex items-center justify-center mb-5 group-hover:bg-[#A6FF4D]/25 transition-colors">
                  <Icon size={22} className="text-[#A6FF4D]" />
                </div>
                <h3 className="font-[family-name:var(--font-manrope)] text-lg font-bold text-white mb-3">
                  {title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[#0B3D2E]/5 border border-[#0B3D2E]/10 text-[#1F7A4D] px-4 py-1.5 rounded-full text-sm font-medium mb-5">
              <Users size={13} />
              Our Leadership
            </div>
            <h2 className="font-[family-name:var(--font-manrope)] text-4xl font-bold text-[#0B3D2E] mb-4">
              Meet the Team
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              The people behind SRS Agri Sciences who work every day to serve farmers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="p-7 bg-[#F7F8FA] border border-gray-100 hover:border-[#0B3D2E]/20 hover:shadow-lg rounded-2xl transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-[#0B3D2E] rounded-2xl flex items-center justify-center text-[#A6FF4D] font-[family-name:var(--font-manrope)] font-bold text-lg mb-5 group-hover:scale-105 transition-transform">
                  {member.initial}
                </div>
                <h3 className="font-[family-name:var(--font-manrope)] text-white font-bold text-lg mb-1 text-[#0B3D2E]">
                  {member.name}
                </h3>
                <div className="text-[#2E9E64] text-sm font-medium mb-4">{member.role}</div>
                <p className="text-gray-400 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing */}
      <section className="py-28 bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#0B3D2E]/5 border border-[#0B3D2E]/10 text-[#1F7A4D] px-4 py-1.5 rounded-full text-sm font-medium mb-7">
                <Award size={13} />
                Quality Standards
              </div>
              <h2 className="font-[family-name:var(--font-manrope)] text-4xl lg:text-5xl font-bold text-[#0B3D2E] leading-[1.1] mb-6">
                Manufacturing &<br />Quality Excellence
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Every SRS product undergoes rigorous quality control from raw material
                sourcing through final packaging. Our manufacturing partners maintain strict
                compliance with agricultural product standards.
              </p>
              <div className="space-y-3.5">
                {qualityPoints.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle size={17} className="text-[#2E9E64] mt-0.5 shrink-0" />
                    <span className="text-gray-600 text-sm leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&q=80')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B3D2E]/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0B3D2E]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-[family-name:var(--font-manrope)] text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Partner with SRS?
          </h2>
          <p className="text-white/60 text-lg mb-10">
            Explore our product range or reach out to become a dealer in your area.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/products"
              className="btn-lime inline-flex items-center justify-center gap-3 bg-[#A6FF4D] hover:bg-[#c0ff70] text-[#0B3D2E] font-bold px-8 py-4 rounded-full transition-all shadow-lg"
            >
              View All Products →
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 border border-white/20 hover:border-white/40 text-white font-semibold px-8 py-4 rounded-full transition-all hover:bg-white/8"
            >
              Contact Us →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
