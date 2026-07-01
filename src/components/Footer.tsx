"use client";

import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="py-16 px-4 border-t border-neon-cyan/10">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="font-cyber text-2xl sm:text-3xl font-bold text-white mb-4"
        >
          Let&apos;s Build{" "}
          <span className="text-neon-cyan neon-text-cyan">Secure Software</span>{" "}
          Together
        </motion.h3>

        <div className="section-divider my-8" />

        <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
          <span>&copy; 2026 Rushikesh Talekar. All Rights Reserved.</span>
        </div>

        <div className="mt-4 flex items-center justify-center gap-1 text-gray-600 text-xs">
          <span>Built with</span>
          <FaHeart className="text-neon-pink text-xs" />
          <span>and code</span>
        </div>
      </div>
    </footer>
  );
}
