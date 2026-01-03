
import { Metadata } from "next";
import ProjectSection from "./ProjectSection";


export const metadata : Metadata= {
  title: "Projects | Prerit Nagpal - Full Stack Developer Portfolio",
  description:
    "Browse Prerit Nagpal’s project portfolio showcasing major, mini, and internship projects built using React, Next.js, MongoDB, and more. Includes live previews and details.",
  keywords: [
    "Prerit Nagpal",
    "Projects",
    "Developer Portfolio",
    "React Projects",
    "Full Stack Developer",
    "Web Development Projects",
    "Major Projects",
    "Mini Projects",
    "Internship Projects",
    "Next.js",
    "MongoDB",
  ],
  openGraph: {
    title: "Projects | Prerit Nagpal - Full Stack Developer",
    description:
      "Explore a range of full-stack projects built by Prerit Nagpal, including major academic, mini, and internship projects.",
    url: "https://prerit-1906.vercel.app/project",
    siteName: "Prerit Nagpal Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Prerit Nagpal",
    description:
      "See the major and mini projects developed by Prerit Nagpal using React, Node.js, and more.",
  },
  robots: {
    index: true,
    follow: true,
  },
};


export default function ProjectPage() {

  return <ProjectSection />
}
