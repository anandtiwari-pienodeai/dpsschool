"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, GraduationCap } from "lucide-react";
import { navLinks, schoolInfo } from "@/lib/data";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md py-2" : "bg-white/95 backdrop-blur-sm py-3"
      }`}
    >
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            {/* TODO: Replace the icon below with your real school logo using next/image */}
            {/* <Image src="/logo.png" alt="School Logo" width={48} height={48} /> */}
            <div className="w-10 h-10 rounded-full bg-[#1e3a8a] flex items-center justify-center shadow-sm group-hover:bg-[#162d6e] transition-colors">
              <GraduationCap className="w-6 h-6 text-[#f59e0b]" />
            </div>
            <div className="hidden sm:block">
              <p className="text-[#1e3a8a] font-bold text-sm leading-tight max-w-[180px]">
                {schoolInfo.shortName}
              </p>
              <p className="text-gray-500 text-xs leading-tight">
                CBSE Affiliated • Est. {schoolInfo.established}
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#1e3a8a] bg-blue-50 font-semibold"
                      : "text-gray-700 hover:text-[#1e3a8a] hover:bg-blue-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/admissions"
              className="ml-3 px-4 py-2 rounded-md text-sm font-semibold bg-[#f59e0b] text-[#1e3a8a] hover:bg-[#d97706] transition-colors shadow-sm"
            >
              Apply Now
            </Link>
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md text-gray-700 hover:text-[#1e3a8a] hover:bg-blue-50 transition-colors"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? "max-h-[400px] opacity-100 mt-3" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col gap-1 pb-4 border-t border-gray-100 pt-3">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#1e3a8a] bg-blue-50 font-semibold"
                      : "text-gray-700 hover:text-[#1e3a8a] hover:bg-blue-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/admissions"
              className="mt-2 px-4 py-2.5 rounded-md text-sm font-semibold bg-[#f59e0b] text-[#1e3a8a] hover:bg-[#d97706] transition-colors text-center"
            >
              Apply Now
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
