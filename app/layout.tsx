// app/layout.tsx

import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "./components/theme-provider";
import Navbar from "./components/Navbar";
import AnnouncementBar from "./components/AnnouncementBar";
import Footer from "./components/footer";
import ChatBot from "./components/ChatBot";

// ✅ SEO Metadata
export const metadata: Metadata = {
  title: "Prerit Nagpal | Web Developer Portfolio",
  description: "Official portfolio of Prerit Nagpal. Web developer specializing in Next.js, React, and modern UI.",
  keywords: ["Prerit Nagpal", "Portfolio", "Web Developer", "Next.js", "React", "Tailwind CSS"],
  metadataBase: new URL("https://prerit-1906.vercel.app/"),
  openGraph: {
    title: "Prerit Nagpal Portfolio",
    description: "Explore the projects and skills of Prerit Nagpal, a passionate web developer.",
    url: "https://prerit-1906.vercel.app/",
    images: [
      {
        url: "/me.png",
        width: 800,
        height: 600,
        alt: "Prerit Nagpal Portfolio",
      },
    ],
  },
  verification: {
    google: "7gGrC56mNd_zStm3-QbdjHX5dTN85dXwIB-jy_CIrIc",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className="bg-background text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AnnouncementBar />
          <Navbar />
          {children}
          <ChatBot />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
