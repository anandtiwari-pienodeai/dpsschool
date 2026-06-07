"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Target, Eye } from "lucide-react";
import { schoolInfo, schoolStats } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function About() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        {/* Section header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="text-center mb-14"
        >
          <span className="text-[#f59e0b] font-semibold text-sm uppercase tracking-widest">
            Who We Are
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a8a] mt-2">
            About Our School
          </h2>
          <div className="mt-3 mx-auto w-16 h-1 rounded-full bg-[#f59e0b]" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left: Story */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Our Story
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Founded in <strong>{schoolInfo.established}</strong> in collaboration with the{" "}
              <strong>{schoolInfo.collaboration}</strong>, Dwivedi Paradise English High School
              was established with a singular vision: to bring world-class education to the heart
              of Jaunpur.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Situated in Mungra Badshahpur, we have grown from a small initiative into a
              thriving institution serving hundreds of families. Our CBSE curriculum, spanning
              Classes 1 through 10, is designed to build strong academic foundations while
              nurturing the whole child — intellectually, socially, and morally.
            </p>

            {/* Highlights */}
            <ul className="space-y-3">
              {[
                `CBSE Affiliated — Classes ${schoolInfo.classes}`,
                `${schoolInfo.type} school open to all communities`,
                "Established in collaboration with General Council of Delhi",
                "Located in Mungra Badshahpur, Jaunpur, UP",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-[#1e3a8a] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right: Mission, Vision + Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="space-y-6"
          >
            {/* Mission */}
            <div className="bg-[#eff6ff] border border-blue-100 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#1e3a8a] flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-bold text-[#1e3a8a] text-lg">Our Mission</h4>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                To empower every student with knowledge, values, and skills that prepare them
                for a rapidly changing world — fostering critical thinking, creativity, and a
                lifelong love of learning.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-[#fffbeb] border border-amber-100 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#f59e0b] flex items-center justify-center">
                  <Eye className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-bold text-[#d97706] text-lg">Our Vision</h4>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                To be the most trusted educational institution in Jaunpur — where every child
                discovers their potential and graduates as a confident, compassionate, and
                responsible citizen.
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {schoolStats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#1e3a8a] rounded-2xl p-5 text-center"
                >
                  <p className="text-3xl font-extrabold text-[#f59e0b]">{stat.value}</p>
                  <p className="text-white/80 text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
