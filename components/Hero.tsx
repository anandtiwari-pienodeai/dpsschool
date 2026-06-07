"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, GraduationCap, Star } from "lucide-react";
import { schoolInfo } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      {/* TODO: Replace this gradient with a real campus photo using next/image:
          <Image src="/hero-bg.jpg" alt="School Campus" fill className="object-cover" priority />
          Then add a dark overlay div on top */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f2460] via-[#1e3a8a] to-[#1e40af]" />

      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-[#f59e0b]/10 blur-3xl" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container-max section-padding relative z-10 py-32 pt-36">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium mb-6"
          >
            <Star className="w-4 h-4 text-[#f59e0b] fill-[#f59e0b]" />
            CBSE Affiliated • Est. {schoolInfo.established}
            <Star className="w-4 h-4 text-[#f59e0b] fill-[#f59e0b]" />
          </motion.div>

          {/* School name */}
          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4"
          >
            {schoolInfo.name}
          </motion.h1>

          {/* Tagline */}
          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-xl sm:text-2xl text-[#f59e0b] font-semibold mb-4"
          >
            &ldquo;{schoolInfo.tagline}&rdquo;
          </motion.p>

          {/* Description */}
          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-base sm:text-lg text-white/80 mb-8 max-w-2xl leading-relaxed"
          >
            A{" "}
            <span className="text-white font-medium">{schoolInfo.type.toLowerCase()}</span>{" "}
            school offering quality education from Classes 1 to 10, fostering academic excellence
            and holistic development in every student.
          </motion.p>

          {/* Location pill */}
          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex items-center gap-2 text-white/70 mb-10"
          >
            <MapPin className="w-4 h-4 text-[#f59e0b]" />
            <span className="text-sm">{schoolInfo.location.full}</span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            custom={5}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#f59e0b] text-[#1e3a8a] font-bold text-base hover:bg-[#d97706] transition-colors shadow-lg shadow-amber-500/30"
            >
              Apply for Admission
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border-2 border-white/30 text-white font-semibold text-base hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              <GraduationCap className="w-5 h-5" />
              Learn More
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L1440 80L1440 40C1200 0 960 0 720 40C480 80 240 80 0 40L0 80Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
