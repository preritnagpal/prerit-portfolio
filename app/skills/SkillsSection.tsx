/* eslint-disable react/no-unescaped-entities */

"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Badge } from "@/app/components/ui/badge";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaBootstrap,
  FaReact,
  FaNodeJs,
  FaGithub,
} from 'react-icons/fa'
import { SiTailwindcss, SiNextdotjs, SiTypescript, SiMongodb } from 'react-icons/si'

const skills = [
  { name: "HTML", level: 5, type: "Frontend Technology", icon: FaHtml5, color: "text-orange-600" },
  { name: "CSS", level: 5, type: "Frontend Technology", icon: FaCss3Alt, color: "text-blue-600" },
  { name: "JavaScript", level: 4, type: "Frontend Technology", icon: FaJs, color: "text-yellow-400" },
  { name: "Bootstrap", level: 4, type: "CSS Framework", icon: FaBootstrap, color: "text-purple-600" },
  { name: "Tailwind CSS", level: 4, type: "CSS Framework", icon: SiTailwindcss, color: "text-cyan-500" },
  { name: "React", level: 3, type: "Frontend Framework", icon: FaReact, color: "text-sky-400" },
  { name: "Next.js", level: 3, type: "Frontend Framework", icon: SiNextdotjs, color: "text-gray-800 dark:text-white" },
  { name: "Typescript", level: 3, type: "Frontend Framework", icon: SiTypescript, color: "text-blue-500" },
  { name: "MongoDB", level: 3, type: "Backend Technology", icon: SiMongodb, color: "text-green-600" },
  { name: "Node.js", level: 2, type: "Backend Technology", icon: FaNodeJs, color: "text-green-700" },
  { name: "GitHub", level: 4, type: "Tool / Version Control", icon: FaGithub, color: "text-gray-700 dark:text-white" },
]

export default function Skills() {
  return (
    <section className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-black py-12 px-4 sm:px-6 md:px-8 lg:px-20 bg-background text-foreground">
      {/* Mobile Header */}
      <div className="lg:hidden mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">My Skills</h2>
          <p className="text-muted-foreground text-sm sm:text-base mb-4">
            Technologies I work with and proficiency levels
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">Frontend</Badge>
            <Badge variant="secondary">Backend</Badge>
            <Badge variant="secondary">CSS</Badge>
            <Badge variant="secondary">Tools</Badge>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8">
        {/* Sidebar - Desktop Only */}
        <div className="hidden lg:block">
          <div className="sticky top-20 p-4 border border-muted rounded-lg bg-muted/20">
            <h4 className="text-lg font-semibold mb-4">Categories</h4>
            <div className="flex flex-wrap gap-2 mb-6">
              <Badge variant="secondary">Frontend</Badge>
              <Badge variant="secondary">Backend</Badge>
              <Badge variant="secondary">CSS Frameworks</Badge>
              <Badge variant="secondary">Tools</Badge>
            </div>

            <h4 className="text-lg font-semibold mb-4">Quote</h4>
            <div className="text-base italic text-muted-foreground">
              "Skills are refined through projects, not just tutorials."
            </div>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex flex-col justify-between h-full min-h-[220px] sm:min-h-[240px] rounded-xl p-5 sm:p-6 border bg-white dark:bg-black border-gray-200 dark:border-white/10 hover:shadow-lg hover:border-primary/40 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-3 sm:mb-4">
                  <skill.icon className={`text-2xl sm:text-3xl ${skill.color}`} />
                  <div className="flex flex-col">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-white">
                      {skill.name}
                    </h3>
                    <span className="text-xs text-muted-foreground">{skill.type}</span>
                  </div>
                </div>

                <div className="mt-auto">
                  <div className="flex items-center gap-1 text-yellow-400 mb-1 sm:mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 sm:h-4 sm:w-4 transition-all duration-200 ${i < skill.level ? "fill-yellow-400" : "text-muted"}`}
                        fill={i < skill.level ? "currentColor" : "none"}
                      />
                    ))}
                  </div>
                  <div className="text-xs text-muted-foreground italic">
                    Rated {skill.level}/5
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}