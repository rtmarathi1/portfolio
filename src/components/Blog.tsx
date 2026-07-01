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

export default function Blog() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 px-6 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Blog"
          subtitle="Topics I write about"
        />

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {blogTopics.map((topic, i) => (
            <motion.div
              key={topic}
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <FaPen className="text-slate-300 group-hover:text-primary-500 text-xs transition-colors duration-200" />
                <span className="text-slate-700 text-sm group-hover:text-slate-900 transition-colors duration-200">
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
