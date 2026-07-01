"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeading from "./SectionHeading";
import { FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    quote:
      "Rushikesh consistently delivers secure, scalable, and well-architected software solutions.",
  },
  {
    quote:
      "An engineer with a strong focus on quality, performance, and innovation.",
  },
];

export default function Testimonials() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title="Testimonials" />

        <div ref={ref} className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-slate-50 rounded-xl p-8 border border-slate-100"
            >
              <FaQuoteLeft className="text-primary-200 text-2xl mb-4" />
              <p className="text-slate-700 text-lg italic leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
