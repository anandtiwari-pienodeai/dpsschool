"use client";

import { motion } from "framer-motion";
import { BookMarked, FlaskConical, Monitor, Trophy, Tv2, Bus } from "lucide-react";
import { facilities } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  BookMarked,
  FlaskConical,
  Monitor,
  Trophy,
  Tv2,
  Bus,
};

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

export default function Facilities() {
  return (
    <section className="section-padding bg-[#f1f5f9]">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-[#f59e0b] font-semibold text-sm uppercase tracking-widest">
            Infrastructure
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a8a] mt-2">
            Our Facilities
          </h2>
          <div className="mt-3 mx-auto w-16 h-1 rounded-full bg-[#f59e0b]" />
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            We invest in world-class infrastructure to ensure every student has access to the
            resources they need to excel.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {facilities.map((facility, idx) => {
            const Icon = iconMap[facility.icon] ?? BookMarked;
            return (
              <motion.div
                key={facility.title}
                variants={cardVariant}
                className="group bg-white rounded-2xl p-7 shadow-sm hover:shadow-md border border-gray-100 hover:border-[#1e3a8a]/20 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-[#eff6ff] group-hover:bg-[#1e3a8a] flex items-center justify-center shrink-0 transition-colors duration-300">
                    <Icon className="w-7 h-7 text-[#1e3a8a] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-base mb-2">{facility.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{facility.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
