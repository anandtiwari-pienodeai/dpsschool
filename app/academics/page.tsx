import type { Metadata } from "next";
import Academics from "@/components/Academics";
import { schoolInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Academics",
  description: `CBSE curriculum for Classes 1–10 at ${schoolInfo.name}. Learn about our subjects, teaching approach, and academic structure.`,
};

export default function AcademicsPage() {
  return (
    <>
      <div className="bg-gradient-to-br from-[#0f2460] via-[#1e3a8a] to-[#1e40af] pt-32 pb-16 text-white text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">Academics</h1>
        <p className="text-white/75 text-lg max-w-xl mx-auto">
          CBSE curriculum designed to inspire curiosity and build strong foundations — Classes 1 to 10.
        </p>
      </div>
      <Academics />
    </>
  );
}
