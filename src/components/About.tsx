"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeading from "./SectionHeading";
import {
  FaDesktop,
  FaShieldAlt,
  FaRobot,
  FaGlobe,
  FaMobileAlt,
  FaChartLine,
  FaCloud,
  FaLock,
} from "react-icons/fa";

const specializations = [
  { icon: FaDesktop, label: "Enterprise Desktop Software" },
  { icon: FaShieldAlt, label: "Cybersecurity Platforms" },
  { icon: FaRobot, label: "AI Applications" },
  { icon: FaGlobe, label: "Web Development" },
  { icon: FaMobileAlt, label: "Mobile Development" },
  { icon: FaChartLine, label: "Trading Platforms" },
  { icon: FaCloud, label: "Cloud Infrastructure" },
  { icon: FaLock, label: "Secure API Development" },
];

const techBadges = [
  "C++",
  "Qt/QML",
  "Python",
  "React",
  "Node.js",
  "AI Integration",
  "Security First Architecture",
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="Who I Am" />

        <div ref={ref} className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              I&apos;m Rushikesh Talekar, a Full-Stack Software Engineer and
              Cybersecurity Engineer passionate about creating modern software
              products that combine security, performance, and exceptional user
              experiences.
            </p>

            <blockquote className="border-l-4 border-primary-500 pl-5 my-8">
              <p className="text-slate-700 italic text-lg">
                &ldquo;I enjoy solving difficult engineering problems and transforming
                ambitious ideas into production-ready products.&rdquo;
              </p>
            </blockquote>

            {/* Stats */}
            <div className="flex gap-12 mb-8">
              <div>
                <div className="text-3xl font-bold text-slate-900">5+</div>
                <div className="text-slate-500 text-sm">Major Products</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900">100+</div>
                <div className="text-slate-500 text-sm">Features Developed</div>
              </div>
            </div>

            {/* Tech Badges */}
            <div className="flex flex-wrap gap-2">
              {techBadges.map((badge) => (
                <span
                  key={badge}
                  className="px-3 py-1.5 text-xs font-medium rounded-full bg-primary-50 text-primary-700 border border-primary-100"
                >
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right - Specializations */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {specializations.map((spec, i) => (
              <motion.div
                key={spec.label}
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 * i }}
                className="bg-slate-50 rounded-xl p-5 text-center hover:shadow-md transition-shadow duration-200"
              >
                <spec.icon className="text-2xl mx-auto mb-3 text-primary-600" />
                <p className="text-slate-700 text-xs font-medium">{spec.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
