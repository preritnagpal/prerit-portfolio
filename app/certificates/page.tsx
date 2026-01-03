
import { Metadata } from "next";
import CertificateSection from "./CertificateSection"; // Adjust the import path as necessary

export const metadata: Metadata = {
  title: "Certificates | Prerit Nagpal",
  description:
    "Explore certifications earned by Prerit Nagpal including internship, programming, and competition awards between 2023–2025.",
  keywords: [
    "Prerit Nagpal Certificates",
    "Internship Certificate",
    "Great Learning JavaScript",
    "Infinity Presentation Winner",
    "Web Developer Certification",
  ],
  openGraph: {
    title: "Certificates | Prerit Nagpal",
    description:
      "Verified certifications earned by Prerit Nagpal from top organizations like Reliance BP and Great Learning.",
    images: [
      {
        url: "/certificates/intern.png", // Update path as per your image folder
        width: 800,
        height: 600,
        alt: "Internship Certificate",
      },
    ],
  },
};


export default function CertificatePage() {
  return <CertificateSection />; 
}
