"use client";
import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-black py-12 px-4 sm:px-6 md:px-8 lg:px-20 bg-background text-foreground">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-center">My Experience</h2>
        <p className="text-muted-foreground text-center mt-2 text-sm sm:text-base">
          Professional journey and key contributions
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white/5 backdrop-blur-md border border-white/10 p-6 sm:p-8 rounded-2xl shadow-xl"
        >
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">
            <div>
              <h3 className="text-lg sm:text-xl font-semibold">Web Developer Intern</h3>
              <p className="text-sm text-muted-foreground">
                <strong>Company:</strong> Jio BP Mobility Limited
              </p>
            </div>
            <div className="flex gap-3 items-center">
              <span className="bg-blue-600/20 text-blue-400 text-xs px-3 py-1 rounded-full whitespace-nowrap">
                Internship
              </span>
              <span className="text-xs text-muted-foreground">
                Jul 2023 – Aug 2023
              </span>
            </div>
          </div>

          <div className="mb-4">
            <h4 className="font-medium mb-1 text-sm sm:text-base">About</h4>
            <p className="text-muted-foreground text-xs sm:text-sm">
              Worked on a web-based tool for aircraft identification using decal image processing.
              Built the frontend and logic integration.
            </p>
          </div>

          <div className="mb-4">
            <h4 className="font-medium mb-1 text-sm sm:text-base">Key Highlights</h4>
            <ul className="list-disc list-inside text-muted-foreground text-xs sm:text-sm space-y-1">
              <li>Created responsive UI with HTML, CSS, JS, C#</li>
              <li>Implemented decal image logic to identify 50+ aircrafts</li>
              <li>Reduced loading time by 30% through optimization</li>
            </ul>
          </div>

          <div className="mb-6">
            <h4 className="font-medium mb-1 text-sm sm:text-base">Tech Stack</h4>
            <div className="flex flex-wrap gap-2 mt-1">
              {["HTML", "CSS", "JavaScript", "C#"].map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-between items-center">
            <a
              href="/certificates/internship.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition flex items-center gap-1"
            >
              View Certificate ↗
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}