"use client";

import { motion } from "framer-motion";
import { admissionSteps } from "@/lib/data";
import AdmissionForm from "./AdmissionForm";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function Admissions() {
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
            Join Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a8a] mt-2">
            Admissions
          </h2>
          <div className="mt-3 mx-auto w-16 h-1 rounded-full bg-[#f59e0b]" />
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            We welcome students from all backgrounds. Our admission process is simple,
            transparent, and student-friendly.
          </p>
        </motion.div>

        {/* Eligibility banner */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="bg-[#eff6ff] border border-blue-200 rounded-2xl p-6 mb-12 flex flex-wrap gap-6 items-center justify-between"
        >
          <div>
            <h3 className="font-bold text-[#1e3a8a] text-lg mb-1">Eligibility</h3>
            <p className="text-gray-600 text-sm max-w-xl">
              Open to all students seeking admission in Classes 1–10. Age eligibility as per CBSE
              norms. Students transferring from other CBSE or State Board schools are welcome with
              a valid Transfer Certificate.
            </p>
          </div>
          <div className="text-center bg-white rounded-xl px-6 py-4 shadow-sm border border-blue-100">
            <p className="text-[#1e3a8a] font-bold text-lg">Classes 1–10</p>
            <p className="text-gray-500 text-xs">CBSE Curriculum</p>
          </div>
        </motion.div>

        {/* Admission steps */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="mb-16"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-8 text-center">Admission Process</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {admissionSteps.map((step, idx) => (
              <div key={step.step} className="relative">
                {/* Connector line */}
                {idx < admissionSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-[#1e3a8a]/20 z-0" />
                )}
                <div className="relative z-10 text-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-16 h-16 rounded-full bg-[#1e3a8a] text-white text-xl font-extrabold flex items-center justify-center mx-auto mb-4">
                    {step.step}
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2">{step.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Inquiry Form */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
        >
          <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">
            Submit an Inquiry
          </h3>
          <div className="max-w-2xl mx-auto">
            <AdmissionForm />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
