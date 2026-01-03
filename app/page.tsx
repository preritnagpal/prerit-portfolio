import { Metadata } from "next";
import HomeSection from "./home/HomeSection";

export const metadata: Metadata = {
  title: "Prerit Nagpal | Full Stack Web Developer",
  description: "Explore the portfolio of Prerit Nagpal — a passionate full stack web developer skilled in React, Next.js, MongoDB, and TypeScript.",
  keywords: [
    "Prerit Nagpal",
    "Full Stack Developer",
    "Next.js Developer",
    "MERN Stack Developer",
    "Web Portfolio",
    "JavaScript Developer"
  ],
  authors: [{ name: "Prerit Nagpal" }],
  openGraph: {
    title: "Prerit Nagpal | Web Developer Portfolio",
    description: "Building scalable and modern web apps with MERN stack and Next.js. Explore my projects and journey.",
    images: ["/me.png"],
    type: "website",
  },
  viewport: "width=device-width, initial-scale=1",
};



export default function HomePage() {
  return <HomeSection />
}
