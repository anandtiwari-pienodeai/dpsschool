import type { Metadata } from "next";
import Facilities from "@/components/Facilities";
import { schoolInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Facilities",
  description: `Explore the world-class facilities at ${schoolInfo.name} — library, science labs, computer lab, sports, smart classrooms, and transport.`,
};

export default function FacilitiesPage() {
  return (
    <>
      <div className="bg-gradient-to-br from-[#0f2460] via-[#1e3a8a] to-[#1e40af] pt-32 pb-16 text-white text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">Our Facilities</h1>
        <p className="text-white/75 text-lg max-w-xl mx-auto">
          State-of-the-art infrastructure to support every dimension of student growth.
        </p>
      </div>
      <Facilities />
    </>
  );
}
