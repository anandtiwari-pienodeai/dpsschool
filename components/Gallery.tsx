"use client";

import { motion } from "framer-motion";
import { galleryImages } from "@/lib/data";

// Tailwind v4 doesn't have arbitrary bg-[#hex] in a variant map, so we use inline styles for placeholder colors
const placeholderColors = [
  "#1e3a8a", "#2563eb", "#1e40af", "#f59e0b",
  "#0f172a", "#164e63", "#1e3a8a", "#92400e", "#14532d",
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Gallery() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-[#f59e0b] font-semibold text-sm uppercase tracking-widest">
            Life at DPEHS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a8a] mt-2">
            Gallery
          </h2>
          <div className="mt-3 mx-auto w-16 h-1 rounded-full bg-[#f59e0b]" />
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            A glimpse into the vibrant life at Dwivedi Paradise English High School.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4"
        >
          {galleryImages.map((img, idx) => (
            <motion.div
              key={img.alt}
              variants={item}
              className={`group relative overflow-hidden rounded-2xl aspect-square cursor-pointer ${
                idx === 0 ? "sm:col-span-2 sm:row-span-2" : ""
              }`}
            >
              {/* Placeholder colored block — TODO: Replace with next/image once real photos are available */}
              {/* <Image src={img.src} alt={img.alt} fill className="object-cover group-hover:scale-105 transition-transform duration-500" /> */}
              <div
                className="w-full h-full flex items-end p-4 group-hover:brightness-90 transition-all duration-300"
                style={{ backgroundColor: placeholderColors[idx % placeholderColors.length] }}
              >
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-xs font-medium">{img.alt}</p>
                </div>
              </div>
              {/* Alt text overlay — always visible */}
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent pointer-events-none">
                <p className="text-white text-xs font-medium">{img.alt}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <p className="text-center text-gray-400 text-sm mt-8">
          {/* TODO: Replace colored placeholder blocks with real school photographs */}
          Photos coming soon. Contact the school office for media requests.
        </p>
      </div>
    </section>
  );
}
