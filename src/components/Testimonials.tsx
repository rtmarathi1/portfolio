"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeading from "./SectionHeading";
import { FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    quote:
      "Rushikesh consistently delivers secure, scalable, and well-architected software solutions.",
    color: "border-neon-cyan/30",
  },
  {
    quote:
      "An engineer with a strong focus on quality, performance, and innovation.",
    color: "border-neon-purple/30",
  },
];

export default function Testimonials() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title="Testimonials" />

        <div ref={ref} className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className={`glass rounded-xl p-8 border ${t.color}`}
            >
              <FaQuoteLeft className="text-neon-cyan/30 text-3xl mb-4" />
              <p className="text-gray-300 text-lg italic leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
