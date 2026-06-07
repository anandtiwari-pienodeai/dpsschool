import type { Metadata } from "next";
import Contact from "@/components/Contact";
import { schoolInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${schoolInfo.name} in ${schoolInfo.location.full}. Find our address, phone, email, and send us a message.`,
};

export default function ContactPage() {
  return (
    <>
      <div className="bg-gradient-to-br from-[#0f2460] via-[#1e3a8a] to-[#1e40af] pt-32 pb-16 text-white text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">Contact Us</h1>
        <p className="text-white/75 text-lg max-w-xl mx-auto">
          We&apos;d love to hear from you. Reach out and we&apos;ll respond as soon as possible.
        </p>
      </div>
      <Contact />
    </>
  );
}
