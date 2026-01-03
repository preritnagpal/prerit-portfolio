
import { Metadata } from "next";
import SkillsSection from "./SkillsSection"; 

export const metadata: Metadata = {
  title: "Skills | Prerit Nagpal - Full Stack Web Developer",
  description:
    "Explore Prerit Nagpal’s technical skills including HTML, CSS, JavaScript, React, Next.js, Node.js, Tailwind CSS, and MongoDB. Rated by experience and categorized by expertise.",
  keywords: [
    "Prerit Nagpal",
    "Skills",
    "Frontend Developer",
    "Full Stack Developer",
    "Web Developer",
    "React",
    "Next.js",
    "Node.js",
    "Tailwind CSS",
    "GitHub",
    "MongoDB",
    "Tech Stack",
    "Developer Portfolio",
  ],
  openGraph: {
    title: "Skills | Prerit Nagpal - Web Developer",
    description:
      "Discover the technologies and frameworks Prerit Nagpal works with. Includes frontend, backend, tools, and ratings.",
    url: "https://prerit-1906.vercel.app/skills",
    siteName: "Prerit Nagpal Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skills | Prerit Nagpal",
    description:
      "HTML, CSS, JavaScript, React, Node.js, and more — check out Prerit Nagpal's tech stack with ratings and categories.",
  },
  robots: {
    index: true,
    follow: true,
  },
};





export default function Skills() {
  return <SkillsSection />; 
}
