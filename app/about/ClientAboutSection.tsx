/* eslint-disable react/no-unescaped-entities */

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaPhone } from "react-icons/fa";

export default function ClientAboutSection() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-black p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-4xl mx-auto">
        {/* Centered Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-12"
        >
          <div className="relative w-40 h-40 mb-6 group">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-400 to-blue-500 opacity-20 blur-md group-hover:opacity-30 transition-all duration-500"></div>
            <Image
              src="/me.png"
              alt="Prerit Nagpal"
              width={160}
              height={160}
              className="relative rounded-full border-4 border-white dark:border-gray-800 object-cover shadow-xl z-10"
              priority
            />
          </div>

          <h2 className="text-3xl font-bold text-center mb-2 bg-gradient-to-r from-gray-700 to-teal-600 dark:from-gray-300 dark:to-teal-400 bg-clip-text text-transparent">
            Prerit Nagpal
          </h2>
          <p className="text-lg text-teal-600 dark:text-teal-400 font-medium mb-6">
            MERN Stack Developer
          </p>
          
          <div className="flex gap-4">
            <a href="https://github.com/preritnagpal" target="_blank" className="text-gray-700 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors">
              <FaGithub className="w-6 h-6" />
            </a>
            <a href="https://linkedin.com/in/preritnagpal" target="_blank" className="text-gray-700 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors">
              <FaLinkedin className="w-6 h-6" />
            </a>
            <a href="https://twitter.com/preritnagpal" target="_blank" className="text-gray-700 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors">
              <FaTwitter className="w-6 h-6" />
            </a>
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white dark:bg-gray-800/50 p-6 sm:p-8 rounded-xl shadow-sm backdrop-blur-sm border border-gray-100 dark:border-gray-700"
        >
          <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center">About Me</h1>
          
          <div className="space-y-5 text-gray-700 dark:text-gray-300 text-justify text-base sm:text-lg leading-relaxed">
            <p>
              Hello, I'm <span className="font-semibold text-black dark:text-white">Prerit Nagpal</span> 👋 A self-driven MERN Stack developer currently pursuing my <span className="font-semibold text-black dark:text-white">Masters of Computer Applications</span> after completing <span className="font-semibold text-black dark:text-white">Bachelor of Computer Applications</span>. I truly believe in <span className="font-semibold text-black dark:text-white">project-based learning</span> — it's how I've grown from building simple UIs to developing full-fledged, secure, and responsive web applications.
            </p>

            <p>
              These days, I'm diving deeper into <span className="font-semibold text-black dark:text-white">Next.js, TypeScript, and MongoDB Atlas</span> to build high-performance, scalable projects. I'm passionate about turning ideas into real-world applications, especially things like custom authentication systems, admin dashboards, and beautiful, user-friendly interfaces.
            </p>

            <p>
              In my free time, you'll often find me solving DSA questions in JavaScript, experimenting with new tools, or improving the UI of my current projects. I'm also someone who values clean code, performance, and pixel-perfect design.
              <br /><br />
              <span className="font-semibold text-black dark:text-white">Let's just say — if I'm not building, I'm learning.</span>
            </p>
          </div>

          {/* Contact & Resume Section */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="font-medium text-lg">Contact Info</h3>
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-teal-600 dark:text-teal-400" />
                <span>preritnagpal1234@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <FaPhone className="text-teal-600 dark:text-teal-400" />
                <span>+91 96900 58658</span>
              </div>
            </div>

            <div className="flex items-end justify-center md:justify-end">
              <a
                href="/Prerit_nagpal_resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto text-center bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-medium py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
              >
                View My Resume
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}