import type { Metadata } from "next";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import { schoolInfo, schoolStats } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about the history, mission, and vision of ${schoolInfo.name}, established in ${schoolInfo.established} in Jaunpur, Uttar Pradesh.`,
};

export default function AboutPage() {
  return (
    <>
      {/* Page hero */}
      <div className="bg-gradient-to-br from-[#0f2460] via-[#1e3a8a] to-[#1e40af] pt-32 pb-16 text-white text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">About Our School</h1>
        <p className="text-white/75 text-lg max-w-xl mx-auto">
          {schoolInfo.tagline}
        </p>
      </div>

      <About />
      <WhyChooseUs />
    </>
  );
}
