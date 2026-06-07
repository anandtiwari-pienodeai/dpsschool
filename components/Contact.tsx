"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { schoolInfo } from "@/lib/data";
import ContactForm from "./ContactForm";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function Contact() {
  return (
    <section className="section-padding bg-[#f1f5f9]">
      <div className="container-max">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="text-center mb-14"
        >
          <span className="text-[#f59e0b] font-semibold text-sm uppercase tracking-widest">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a8a] mt-2">
            Contact Us
          </h2>
          <div className="mt-3 mx-auto w-16 h-1 rounded-full bg-[#f59e0b]" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Info + Map */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="space-y-6"
          >
            {/* Contact cards */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-5">
              <InfoRow icon={MapPin} label="Address">
                <p className="text-gray-700 text-sm">{schoolInfo.location.full}</p>
              </InfoRow>
              <InfoRow icon={Phone} label="Phone">
                {schoolInfo.contact.phone.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="block text-[#1e3a8a] text-sm hover:underline">
                    {p}
                  </a>
                ))}
              </InfoRow>
              <InfoRow icon={Mail} label="Email">
                <a href={`mailto:${schoolInfo.contact.email}`} className="text-[#1e3a8a] text-sm hover:underline">
                  {schoolInfo.contact.email}
                </a>
              </InfoRow>
              <InfoRow icon={Clock} label="Office Hours">
                <p className="text-gray-700 text-sm">Monday – Saturday: 8:00 AM – 3:00 PM</p>
                <p className="text-gray-500 text-xs">Closed on Sundays & Public Holidays</p>
              </InfoRow>
            </div>

            {/* Map embed */}
            <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-64">
              {/* TODO: Replace with the actual Google Maps embed URL for the school's location */}
              <iframe
                title="School Location Map"
                src={schoolInfo.contact.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ElementType;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-full bg-[#eff6ff] flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-[#1e3a8a]" />
      </div>
      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-0.5">{label}</p>
        {children}
      </div>
    </div>
  );
}
