import type { Metadata } from "next";
import Admissions from "@/components/Admissions";
import { schoolInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Admissions",
  description: `Apply for admission at ${schoolInfo.name}. Learn about our admission process, eligibility criteria, and submit an inquiry for Classes 1–10.`,
};

export default function AdmissionsPage() {
  return (
    <>
      <div className="bg-gradient-to-br from-[#0f2460] via-[#1e3a8a] to-[#1e40af] pt-32 pb-16 text-white text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">Admissions</h1>
        <p className="text-white/75 text-lg max-w-xl mx-auto">
          We welcome students from all backgrounds. Join our growing family of learners today.
        </p>
      </div>
      <Admissions />
    </>
  );
}
