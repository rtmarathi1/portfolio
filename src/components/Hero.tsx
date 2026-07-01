"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaDownload, FaEnvelope } from "react-icons/fa";
import { HiArrowDown } from "react-icons/hi";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-4"
    >
      <div className="text-center max-w-5xl mx-auto">
        {/* Glitch Name */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1
            className="glitch-text font-cyber text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6"
            data-text="Rushikesh Talekar"
          >
            Rushikesh Talekar
          </h1>
        </motion.div>

        {/* Typing Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg sm:text-xl md:text-2xl text-neon-cyan font-mono mb-8 h-8"
        >
          <TypeAnimation
            sequence={[
              "Founder",
              2000,
              "Full-Stack Software Engineer",
              2000,
              "Cybersecurity Engineer",
              2000,
              "AI Developer",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="neon-text-cyan"
          />
        </motion.div>

        {/* Introduction */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="text-gray-400 text-base sm:text-lg max-w-3xl mx-auto mb-10 leading-relaxed"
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
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <a
            href="#projects"
            className="px-8 py-3 bg-transparent border border-neon-cyan text-neon-cyan hover:bg-neon-cyan/10 hover:shadow-neon-cyan rounded-md transition-all duration-300 font-semibold text-sm uppercase tracking-wider"
          >
            View Projects
          </a>
          <a
            href="#"
            className="px-8 py-3 bg-neon-purple/20 border border-neon-purple text-neon-purple hover:bg-neon-purple/30 hover:shadow-neon-purple rounded-md transition-all duration-300 font-semibold text-sm uppercase tracking-wider flex items-center gap-2"
          >
            <FaDownload /> Download Resume
          </a>
          <a
            href="#contact"
            className="px-8 py-3 bg-neon-pink/20 border border-neon-pink text-neon-pink hover:bg-neon-pink/30 hover:shadow-neon-pink rounded-md transition-all duration-300 font-semibold text-sm uppercase tracking-wider flex items-center gap-2"
          >
            <FaEnvelope /> Contact Me
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="flex justify-center gap-6"
        >
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-neon-cyan text-2xl transition-colors"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-neon-cyan text-2xl transition-colors"
          >
            <FaLinkedin />
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <HiArrowDown className="text-neon-cyan text-2xl" />
        </motion.div>
      </motion.div>
    </section>
  );
}
