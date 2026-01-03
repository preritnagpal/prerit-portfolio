/* eslint-disable react/no-unescaped-entities */

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ScrollArea } from "@/app/components/ui/scroll-area";

const certificates = [
  {
    title: "Internship Certificate",
    issuer: "Reliance BP Mobility Limited",
    date: "Sep 2023",
    image: "/certificates/intern.png",
    link: "/certificates/internship.pdf",
  },
  {
    title: "JavaScript Basics",
    issuer: "Great Learning",
    date: "Jul 2024",
    image: "/certificates/great.png",
    link: "/certificates/js.pdf",
  },
  {
    title: "Winner, Tejas Presentation Competition",
    issuer: "Infinity - Personality Development",
    date: "May 2025",
    image: "/certificates/infinity.png",
    link: "/certificates/infinity.pdf",
  },
];

export default function CertificatePage() {
  return (
    <section className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-black py-12 px-4 sm:px-6 md:px-8 lg:px-20 bg-background text-foreground">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8">
        {/* Mobile Header - Shows only on small screens */}
        <div className="lg:hidden mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold mb-4">My Certifications</h1>
          <div className="text-muted-foreground mb-4">
            <p className="mb-2">Industry-recognized certifications from top platforms</p>
            <p>Issued between 2023–2025 • Self-paced learning</p>
          </div>
        </div>

        {/* Sidebar / Index - Hidden on mobile */}
        <div className="hidden lg:block">
          <div className="sticky top-20 p-4 border border-muted rounded-lg bg-muted/20">
            <h4 className="text-lg font-semibold mb-4">Highlights</h4>
            <ul className="space-y-2 text-base text-muted-foreground mb-6">
              <li>• Industry-Recognized Certifications</li>
              <li>• Verified by top platforms</li>
              <li>• Issued between 2023–2025</li>
              <li>• Learning Mode: Self-paced</li>
            </ul>

            <h4 className="text-lg font-semibold mb-3">Quote</h4>
            <div className="text-base italic text-muted-foreground">
              "Every certificate I earn reflects the effort I invest in becoming a better developer."
            </div>
          </div>
        </div>

        {/* Certificates Grid */}
        <ScrollArea className="lg:col-span-3 h-[calc(100vh-180px)] sm:h-[75vh] pr-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
            {certificates.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="rounded-xl overflow-hidden border border-muted bg-white dark:bg-zinc-900 shadow-sm hover:shadow-md transition-all"
              >
                <div className="relative w-full aspect-video">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-4 space-y-2">
                  <h3 className="font-semibold text-lg line-clamp-1">{cert.title}</h3>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-sm text-muted-foreground gap-1 sm:gap-2">
                    <span className="line-clamp-1">{cert.issuer}</span>
                    <span>{cert.date}</span>
                  </div>

                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-sm  text-muted-foreground hover:text-primary  transition-colors"
                  >
                    View Certificate ↗
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </section>
  );
}