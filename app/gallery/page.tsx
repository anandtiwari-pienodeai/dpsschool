import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import { schoolInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Photo gallery of life at ${schoolInfo.name} — campus, classrooms, events, sports, and more.`,
};

export default function GalleryPage() {
  return (
    <>
      <div className="bg-gradient-to-br from-[#0f2460] via-[#1e3a8a] to-[#1e40af] pt-32 pb-16 text-white text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">Gallery</h1>
        <p className="text-white/75 text-lg max-w-xl mx-auto">
          A window into the vibrant life and achievements at our school.
        </p>
      </div>
      <Gallery />
    </>
  );
}
