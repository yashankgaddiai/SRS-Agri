"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navBg =
    !isHome || scrolled
      ? "bg-white/90 backdrop-blur-xl shadow-lg shadow-black/5 border-b border-gray-100/80"
      : "bg-transparent";

  const textColor = !isHome || scrolled ? "text-[#0B3D2E]" : "text-white";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="shrink-0 group">
            <div
              className={`rounded-xl px-2 py-1 transition-all duration-300 ${
                !isHome || scrolled
                  ? "bg-transparent"
                  : "bg-white/15 backdrop-blur-sm"
              }`}
            >
              <Image
                src="/logo.png"
                alt="SRS Agri Sciences"
                width={140}
                height={95}
                className="h-10 lg:h-12 w-auto object-contain"
                priority
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <div
              className={`flex items-center gap-0.5 px-2 py-1.5 rounded-full transition-all duration-300 ${
                !isHome || scrolled
                  ? "bg-gray-50 border border-gray-200/80"
                  : "bg-white/10 border border-white/20"
              }`}
            >
              {navLinks.filter(link => link.href !== "/contact").map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    pathname === link.href
                      ? "bg-[#0B3D2E] text-[#A6FF4D] shadow-sm"
                      : `${textColor} hover:bg-[#0B3D2E]/10 hover:text-[#0B3D2E]`
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <Link
              href="/contact"
              className="ml-3 btn-lime flex items-center gap-2 bg-[#A6FF4D] hover:bg-[#bfff6e] text-[#0B3D2E] font-bold px-5 py-2.5 rounded-full text-sm shadow-md"
            >
              Get in Touch
              <span className="text-base leading-none">↗</span>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-2 rounded-xl transition-all duration-200 ${
              !isHome || scrolled
                ? "text-[#0B3D2E] hover:bg-gray-100"
                : "text-white hover:bg-white/15"
            }`}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-2xl overflow-hidden"
          >
            <div className="px-4 py-5 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    pathname === link.href
                      ? "bg-[#0B3D2E] text-[#A6FF4D]"
                      : "text-[#0B3D2E] hover:bg-[#0B3D2E]/5"
                  }`}
                >
                  {link.label}
                  <ChevronDown size={14} className="-rotate-90 opacity-40" />
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="block mt-4 text-center bg-[#A6FF4D] text-[#0B3D2E] font-bold px-4 py-3.5 rounded-xl text-sm hover:bg-[#bfff6e] transition-colors shadow-md"
              >
                Get in Touch ↗
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
