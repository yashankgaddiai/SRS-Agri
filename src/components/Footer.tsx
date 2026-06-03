import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Globe, Share2, Play } from "lucide-react";
import { products } from "@/lib/products";

const footerProducts = [
  { name: "Fighter", href: "/products/fighter" },
  { name: "Roxx", href: "/products/roxx" },
  { name: "Dharma", href: "/products/dharma" },
  { name: "Dollar", href: "/products/dollar" },
  { name: "ANU", href: "/products/anu" },
  { name: "Crazy", href: "/products/crazy" },
];

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a1f15] text-white">
      {/* Top accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#A6FF4D]/30 to-transparent" />

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <div className="inline-block bg-white rounded-xl px-3 py-2">
                <Image
                  src="/logo.png"
                  alt="SRS Agri Sciences"
                  width={140}
                  height={95}
                  className="h-12 w-auto object-contain"
                />
              </div>
              <div className="text-[#A6FF4D]/55 text-xs mt-3">మన గ్రామం, మన రైతు, మన డీలర్</div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Delivering reliable agricultural solutions that improve crop productivity
              and support farmer prosperity across Telangana.
            </p>
            <div className="flex gap-2.5">
              {[Globe, Share2, Play].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/8 border border-white/10 hover:bg-[#A6FF4D] hover:border-[#A6FF4D] hover:text-[#0B3D2E] flex items-center justify-center transition-all duration-200"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white/70 mb-5 text-xs uppercase tracking-[0.12em]">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-[#A6FF4D] text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="text-[#A6FF4D]/40 group-hover:text-[#A6FF4D] text-xs transition-colors">
                      →
                    </span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Products */}
          <div>
            <h4 className="font-semibold text-white/70 mb-5 text-xs uppercase tracking-[0.12em]">
              Our Products
            </h4>
            <ul className="space-y-3">
              {footerProducts.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    className="text-white/60 hover:text-[#A6FF4D] text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="text-[#A6FF4D]/40 group-hover:text-[#A6FF4D] text-xs transition-colors">
                      →
                    </span>
                    {p.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="text-[#A6FF4D] hover:text-[#c0ff70] text-sm font-medium transition-colors"
                >
                  View All {products.length} Products →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white/70 mb-5 text-xs uppercase tracking-[0.12em]">
              Contact Us
            </h4>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin size={15} className="text-[#A6FF4D] mt-0.5 shrink-0" />
                <p className="text-white/60 text-sm leading-relaxed">
                  Sy. No. 361, 363, 36/A, Thorrur (V),
                  <br />
                  Abdullapurmet (M), R.R. Dist,
                  <br />
                  Telangana – 501 505
                </p>
              </div>
              <div className="flex gap-3 items-center">
                <Phone size={15} className="text-[#A6FF4D] shrink-0" />
                <a
                  href="tel:+917416690505"
                  className="text-white/60 hover:text-[#A6FF4D] text-sm transition-colors"
                >
                  +91 74166 90505
                </a>
              </div>
              <div className="flex gap-3 items-center">
                <Mail size={15} className="text-[#A6FF4D] shrink-0" />
                <a
                  href="mailto:srsagrisciences@gmail.com"
                  className="text-white/60 hover:text-[#A6FF4D] text-sm transition-colors"
                >
                  srsagrisciences@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} SRS Agri Sciences. All rights reserved.
          </p>
          <p className="text-white/35 text-xs text-center sm:text-right">
            No Stock Returns · No Other Discounts · GST +5% extra on bio stimulants
          </p>
        </div>
      </div>
    </footer>
  );
}
