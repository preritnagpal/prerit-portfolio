/* eslint-disable react/no-unescaped-entities */

'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="bg-white text-black dark:bg-black dark:text-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-black min-h-[calc(100dvh-80px)] w-full relative overflow-hidden px-4 sm:px-6 lg:px-8 pt-16 md:pt-10">
        {/* Container for content and image */}
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 py-8 md:py-12 lg:py-20">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2 order-2 lg:order-1 text-center lg:text-left"
          >
            <h1 className="text-3xl xs:text-4xl sm:text-5xl font-medium mb-4 sm:mb-6 leading-tight">
              Hi, I'm <span className="text-teal-600 dark:text-teal-500">Prerit Nagpal</span> 
            </h1>
            <p className="text-gray-700 dark:text-gray-400 mb-5 sm:mb-6 text-base sm:text-lg md:text-xl leading-relaxed">
              Passionate about transforming ideas into smooth, scalable, and high-performance web experiences...
            </p>
            
            <div className="flex justify-center lg:justify-start gap-3 sm:gap-4 mb-5 flex-wrap">
              <a
                href="https://github.com/preritnagpal"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-700 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
              >
                <FaGithub className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="text-sm sm:text-base">GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/preritnagpal"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-700 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
              >
                <FaLinkedin className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="text-sm sm:text-base">LinkedIn</span>
              </a>
            </div>
            
            <div className="flex justify-center lg:justify-start gap-3 sm:gap-4 flex-wrap">
              <Link href="/about">
                <button className="cursor-pointer bg-teal-600 hover:bg-teal-700 text-white px-5 sm:px-6 py-2 rounded-md font-medium transition text-sm sm:text-base">
                  About me
                </button>
              </Link>
              <a href="/Prerit_nagpal_resume.pdf" download>
                <button className="cursor-pointer border border-black dark:border-teal-500 text-teal-600 dark:text-white px-4 sm:px-5 py-2 rounded-md hover:bg-white hover:text-black dark:hover:bg-gray-100 dark:hover:text-black transition text-sm sm:text-base">
                  Download Resume
                </button>
              </a>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="w-full lg:w-1/2 order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl">
              <Image 
                src="/hero.png"
                alt="Developer using your platform"
                width={600}
                height={500}
                priority
                className="rounded-lg w-full h-auto"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                }}
              />
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}