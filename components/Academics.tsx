"use client";

import { motion } from "framer-motion";
import { BookOpen, CheckCircle2 } from "lucide-react";
import { classesList, subjectsList } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const levelColors: Record<string, string> = {
  Primary: "bg-blue-50 text-blue-700 border-blue-200",
  Middle: "bg-amber-50 text-amber-700 border-amber-200",
  Secondary: "bg-green-50 text-green-700 border-green-200",
};

export default function Academics() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="text-center mb-14"
        >
          <span className="text-[#f59e0b] font-semibold text-sm uppercase tracking-widest">
            Curriculum
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a8a] mt-2">
            Academics
          </h2>
          <div className="mt-3 mx-auto w-16 h-1 rounded-full bg-[#f59e0b]" />
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            Our CBSE curriculum is thoughtfully structured to build strong foundations and
            prepare students for higher education and life.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Classes breakdown */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#1e3a8a]" />
              Classes Overview
            </h3>
            <div className="space-y-4">
              {classesList.map((cls) => (
                <div
                  key={cls.grade}
                  className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 hover:border-[#1e3a8a]/20 hover:shadow-sm transition-all"
                >
                  <div className="w-16 h-16 rounded-xl bg-[#1e3a8a] flex items-center justify-center shrink-0 text-center">
                    <span className="text-white text-xs font-bold leading-tight px-1">
                      {cls.grade}
                    </span>
                  </div>
                  <div>
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold border mb-1 ${levelColors[cls.level] ?? ""}`}
                    >
                      {cls.level}
                    </span>
                    <p className="text-gray-600 text-sm">{cls.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Subjects + Approach */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">Subjects Offered</h3>
            <div className="grid grid-cols-2 gap-2 mb-8">
              {subjectsList.map((subject) => (
                <div key={subject} className="flex items-center gap-2 text-gray-700 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#1e3a8a] shrink-0" />
                  {subject}
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] rounded-2xl p-6 text-white">
              <h4 className="font-bold text-lg mb-3 text-[#f59e0b]">Our Teaching Approach</h4>
              <ul className="space-y-2 text-sm text-white/85">
                {[
                  "Activity-based and experiential learning for lower classes",
                  "Concept-first teaching with regular practice and revision",
                  "Regular assessments aligned with CBSE guidelines",
                  "Individual attention with small-group instruction",
                  "Emphasis on reading, writing, and communication skills",
                  "Regular parent-teacher meetings for student progress updates",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="text-[#f59e0b] mt-0.5">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
