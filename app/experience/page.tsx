
import { Metadata } from "next";
import ExperienceSection from "./ExperienceSection"; 

export const metadata : Metadata = {
  title: "Experience | Prerit Nagpal - Web Developer",
  description:
    "Explore Prerit Nagpal's professional experience as a Web Developer Intern at Jio BP Mobility Limited. See key contributions, tech stack, and project highlights.",
  keywords: [
    "Prerit Nagpal",
    "Web Developer",
    "Internship",
    "Jio BP Mobility",
    "Experience",
    "Frontend Developer",
    "Software Engineering Intern",
    "C# Projects",
    "Decal Image Processing",
  ],
  openGraph: {
    title: "Experience | Prerit Nagpal",
    description:
      "Worked on aircraft identification tool using decal image processing. Built UI and core logic integration at Jio BP Mobility Limited.",
    url: "https://prerit-1906.vercel.app/experience",
    siteName: "Prerit Nagpal Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Experience | Prerit Nagpal",
    description:
      "Built responsive tools for aircraft identification as a Web Developer Intern at Jio BP Mobility. See highlights and technologies used.",
  },
};


export default function Experience() {
  return <ExperienceSection />; 
}
