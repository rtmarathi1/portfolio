"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeading from "./SectionHeading";
import { FaPen } from "react-icons/fa";

const blogTopics = [
  "Building an Antivirus Engine in C++",
  "Malware Detection Techniques",
  "Qt/QML Development",
  "AI in Cybersecurity",
  "Trading Platform Architecture",
  "Secure Software Development",
  "Windows Internals",
  "Threat Hunting",
  "Reverse Engineering",
  "Digital Forensics",
];

const colors = [
  "border-neon-cyan/30 hover:border-neon-cyan/60",
  "border-neon-purple/30 hover:border-neon-purple/60",
  "border-neon-green/30 hover:border-neon-green/60",
  "border-neon-pink/30 hover:border-neon-pink/60",
];

export default function Blog() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Blog"
          subtitle="Topics I write about"
        />

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {blogTopics.map((topic, i) => (
            <motion.div
              key={topic}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={`glass rounded-lg p-4 border ${
                colors[i % colors.length]
              } transition-all cursor-pointer group`}
            >
              <div className="flex items-center gap-3">
                <FaPen className="text-gray-500 group-hover:text-neon-cyan text-xs transition-colors" />
                <span className="text-gray-300 text-sm group-hover:text-white transition-colors">
                  {topic}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
