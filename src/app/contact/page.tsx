import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | SRS Agri Sciences",
  description: "Reach out to SRS Agri Sciences for product guidance, dealer inquiries, or support. Located in Abdullapurmet, Telangana.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[45vh] flex items-center justify-center overflow-hidden pt-20 bg-[#0B3D2E]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1920&q=80')",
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
        <div className="relative z-10 text-center px-4 py-20">
          <div className="inline-flex items-center gap-2 bg-[#A6FF4D]/15 border border-[#A6FF4D]/25 text-[#A6FF4D] px-4 py-1.5 rounded-full text-sm font-medium mb-7">
            <MessageCircle size={13} />
            Get In Touch
          </div>
          <h1 className="font-[family-name:var(--font-manrope)] text-5xl lg:text-7xl font-bold text-white mb-5">
            Contact Us
          </h1>
          <p className="text-white/65 text-xl max-w-2xl mx-auto">
            Reach out for product guidance, dealer inquiries, or any support you need.
          </p>
        </div>
      </section>

      {/* Contact info + form */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Left: info */}
            <div className="lg:col-span-2 space-y-7">
              <div>
                <h2 className="font-[family-name:var(--font-manrope)] text-3xl font-bold text-[#0B3D2E] mb-3">
                  We&apos;re Here to Help
                </h2>
                <p className="text-gray-500 leading-relaxed">
                  Whether you&apos;re a farmer looking for the right product, a dealer
                  interested in partnership, or a distributor exploring opportunities —
                  our team is ready to assist.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    icon: MapPin,
                    label: "Address",
                    content: (
                      <p className="text-gray-500 text-sm leading-relaxed">
                        Sy. No. 361, 363, 36/A, Thorrur (V),
                        <br />
                        Abdullapurmet (M), R.R. Dist,
                        <br />
                        Telangana – 501 505
                      </p>
                    ),
                  },
                  {
                    icon: Phone,
                    label: "Customer Care",
                    content: (
                      <>
                        <a
                          href="tel:+917416690505"
                          className="text-[#1F7A4D] font-bold hover:underline"
                        >
                          +91 74166 90505
                        </a>
                        <p className="text-gray-500 text-xs mt-0.5">
                          Monday – Saturday, 9 AM – 6 PM
                        </p>
                      </>
                    ),
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    content: (
                      <>
                        <a
                          href="mailto:srsagrisciences@gmail.com"
                          className="text-[#1F7A4D] font-bold hover:underline text-sm break-all"
                        >
                          srsagrisciences@gmail.com
                        </a>
                        <p className="text-gray-500 text-xs mt-0.5">
                          We reply within 24 hours
                        </p>
                      </>
                    ),
                  },
                  {
                    icon: Clock,
                    label: "Business Hours",
                    content: (
                      <p className="text-gray-500 text-sm leading-relaxed">
                        Monday – Saturday: 9:00 AM – 6:00 PM
                        <br />
                        Sunday: Closed
                      </p>
                    ),
                  },
                ].map(({ icon: Icon, label, content }) => (
                  <div
                    key={label}
                    className="flex gap-4 p-5 bg-[#F7F8FA] rounded-2xl border border-gray-100 hover:border-[#0B3D2E]/15 hover:shadow-sm transition-all"
                  >
                    <div className="w-11 h-11 bg-[#0B3D2E] rounded-xl flex items-center justify-center shrink-0">
                      <Icon size={17} className="text-[#A6FF4D]" />
                    </div>
                    <div>
                      <div className="font-bold text-[#0B3D2E] text-sm mb-1">{label}</div>
                      {content}
                    </div>
                  </div>
                ))}
              </div>

              {/* Bank details */}
              <div className="p-5 bg-[#0B3D2E] rounded-2xl">
                <h4 className="font-bold text-sm mb-3 text-[#A6FF4D]">Bank Details</h4>
                <div className="space-y-1.5 text-sm text-white/65">
                  <div>
                    <span className="text-white/45">Bank:</span> Kotak Mahindra Bank
                  </div>
                  <div>
                    <span className="text-white/45">A/C:</span> 9154633339
                  </div>
                  <div>
                    <span className="text-white/45">IFSC:</span> KKBK0008411
                  </div>
                  <div>
                    <span className="text-white/45">Branch:</span> Pasamla, Hayath Nagar,
                    Hyderabad
                  </div>
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="py-0">
        <div className="w-full h-80 bg-[#0B3D2E]/5 flex items-center justify-center relative overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1920&q=60')",
            }}
          />
          <div className="relative z-10 text-center">
            <div className="w-14 h-14 bg-[#0B3D2E] rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl">
              <MapPin size={24} className="text-[#A6FF4D]" />
            </div>
            <p className="font-[family-name:var(--font-manrope)] text-[#0B3D2E] font-bold text-lg">
              SRS Agri Sciences
            </p>
            <p className="text-[#1F7A4D] text-sm mb-4">
              Abdullapurmet, R.R. District, Telangana – 501 505
            </p>
            <a
              href="https://maps.google.com/?q=Abdullapurmet,Telangana"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0B3D2E] text-[#A6FF4D] text-sm px-6 py-3 rounded-full hover:bg-[#1F7A4D] transition-colors shadow-lg"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </section>

      {/* Product strip */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-[family-name:var(--font-manrope)] text-3xl font-bold text-[#0B3D2E] mb-3">
            Our Product Range
          </h2>
          <p className="text-gray-500 mb-10">
            Explore our complete portfolio of agricultural solutions
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 mb-10">
            {[
              "Fighter", "Roxx", "Dharma", "Dollar", "ANU", "Crazy",
              "Jawan", "Alex", "Supreme", "Naga 999", "Varam", "Sitara",
            ].map((name) => (
              <div
                key={name}
                className="aspect-square rounded-2xl bg-[#F7F8FA] border border-gray-100 hover:border-[#0B3D2E]/20 hover:shadow-md flex items-center justify-center text-[#0B3D2E] font-semibold text-sm transition-all duration-200 cursor-default"
              >
                {name}
              </div>
            ))}
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-[#0B3D2E] hover:bg-[#1F7A4D] text-white font-bold px-8 py-4 rounded-full transition-all shadow-md hover:shadow-lg"
          >
            View All Products
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
