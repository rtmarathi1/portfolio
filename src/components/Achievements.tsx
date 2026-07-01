"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeading from "./SectionHeading";
import { FaCheckCircle } from "react-icons/fa";

const achievements = [
  "Built enterprise cybersecurity products",
  "Developed AI-powered software",
  "Designed scalable desktop applications",
  "Built algorithmic trading systems",
  "Developed secure APIs",
  "Created modern UI/UX interfaces",
  "Delivered production-ready software",
];

export default function Achievements() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 px-6 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title="Achievements" />

        <div ref={ref} className="grid sm:grid-cols-2 gap-4">
          {achievements.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -15 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-white rounded-lg p-5 flex items-center gap-4 shadow-sm"
            >
              <FaCheckCircle className="text-primary-500 flex-shrink-0" />
              <span className="text-slate-700 text-sm">{item}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
