"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      <h2 className="font-cyber text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
        <span className="text-neon-cyan neon-text-cyan">&lt;</span>
        {title}
        <span className="text-neon-cyan neon-text-cyan">/&gt;</span>
      </h2>
      {subtitle && (
        <p className="text-gray-400 text-base max-w-2xl mx-auto">{subtitle}</p>
      )}
      <div className="mt-4 mx-auto w-24 h-[2px] bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink" />
    </motion.div>
  );
}
