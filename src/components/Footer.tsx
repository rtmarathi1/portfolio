"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="py-16 px-6 bg-slate-900">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-2xl sm:text-3xl font-bold text-white mb-4"
        >
          Let&apos;s Build{" "}
          <span className="text-primary-400">Secure Software</span>{" "}
          Together
        </motion.h3>

        <div className="mt-8 h-px w-16 mx-auto bg-slate-700" />

        <div className="mt-8 text-slate-400 text-sm">
          &copy; 2026 Rushikesh Talekar. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
