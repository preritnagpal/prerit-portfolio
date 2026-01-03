
import { Metadata } from "next";
import ClientAboutSection from "./ClientAboutSection";

export const metadata:Metadata = {
  title: "About Me",
  description: "Learn more about Prerit Nagpal and his journey as a developer.",
  keywords: ["About Prerit", "Developer Journey", "About Me"],
};

export default function AboutPage() {
   return <ClientAboutSection />;
}
