"use client";

import { motion } from "framer-motion";
import { Award, Users, BookOpen, Shield } from "lucide-react";
import { whyChooseUs } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  Award,
  Users,
  BookOpen,
  Shield,
};

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

export default function WhyChooseUs() {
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
            Our Strengths
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a8a] mt-2">
            Why Choose Us?
          </h2>
          <div className="mt-3 mx-auto w-16 h-1 rounded-full bg-[#f59e0b]" />
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            We go beyond textbooks to provide an environment where students thrive academically
            and grow as well-rounded individuals.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {whyChooseUs.map((item) => {
            const Icon = iconMap[item.icon] ?? Award;
            return (
              <motion.div
                key={item.title}
                variants={cardVariant}
                className="group bg-white rounded-2xl p-7 shadow-sm hover:shadow-md border border-gray-100 hover:border-[#1e3a8a]/20 transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[#eff6ff] group-hover:bg-[#1e3a8a] flex items-center justify-center mb-5 transition-colors duration-300">
                  <Icon className="w-8 h-8 text-[#1e3a8a] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-gray-800 text-lg mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
