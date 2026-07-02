"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaDownload, FaEnvelope } from "react-icons/fa";
import { HiArrowDown } from "react-icons/hi";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="text-center max-w-4xl mx-auto">
        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 tracking-tight"
        >
          Rushikesh Talekar
        </motion.h1>

        {/* Title */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg sm:text-xl text-slate-500 font-medium mb-8"
        >
          Founder &bull; Full-Stack Software Engineer &bull; Cybersecurity Engineer &bull; AI Developer
        </motion.p>

        {/* Introduction */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          I design and build enterprise-grade cybersecurity platforms, intelligent
          trading systems, AI-powered applications, and scalable desktop, web, and
          cloud software. My mission is to create innovative products that solve
          real-world security and automation challenges.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <a
            href="#projects"
            className="px-8 py-3 bg-primary-600 text-white hover:bg-primary-700 rounded-lg transition-colors duration-200 font-medium text-sm"
          >
            View Projects
          </a>
          <a
            href="#"
            className="px-8 py-3 border border-slate-300 text-slate-700 hover:border-primary-400 hover:text-primary-600 rounded-lg transition-colors duration-200 font-medium text-sm flex items-center gap-2"
          >
            <FaDownload className="text-xs" /> Download Resume
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border border-slate-300 text-slate-700 hover:border-primary-400 hover:text-primary-600 rounded-lg transition-colors duration-200 font-medium text-sm flex items-center gap-2"
          >
            <FaEnvelope className="text-xs" /> Contact Me
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex justify-center gap-5"
        >
          <a
            href="https://github.com/rushikesh0803"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-primary-600 text-xl transition-colors duration-200"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com/in/rushikeshtalekar96"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-primary-600 text-xl transition-colors duration-200"
          >
            <FaLinkedin />
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <HiArrowDown className="text-slate-400 text-xl" />
        </motion.div>
      </motion.div>
    </section>
  );
}
