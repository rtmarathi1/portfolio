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
  { icon: FaDesktop, label: "Enterprise Desktop Software", color: "text-neon-cyan" },
  { icon: FaShieldAlt, label: "Cybersecurity Platforms", color: "text-neon-purple" },
  { icon: FaRobot, label: "AI Applications", color: "text-neon-green" },
  { icon: FaGlobe, label: "Web Development", color: "text-neon-pink" },
  { icon: FaMobileAlt, label: "Mobile Development", color: "text-neon-cyan" },
  { icon: FaChartLine, label: "Trading Platforms", color: "text-neon-purple" },
  { icon: FaCloud, label: "Cloud Infrastructure", color: "text-neon-green" },
  { icon: FaLock, label: "Secure API Development", color: "text-neon-pink" },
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
    <section id="about" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Who I Am" />

        <div ref={ref} className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I&apos;m Rushikesh Talekar, a Full-Stack Software Engineer and
              Cybersecurity Engineer passionate about creating modern software
              products that combine security, performance, and exceptional user
              experiences.
            </p>

            <blockquote className="border-l-2 border-neon-cyan pl-4 my-8">
              <p className="text-neon-cyan italic text-lg">
                &ldquo;I enjoy solving difficult engineering problems and transforming
                ambitious ideas into production-ready products.&rdquo;
              </p>
            </blockquote>

            {/* Stats */}
            <div className="flex gap-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-neon-cyan neon-text-cyan font-cyber">
                  5+
                </div>
                <div className="text-gray-400 text-sm">Major Products</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-neon-purple neon-text-purple font-cyber">
                  100+
                </div>
                <div className="text-gray-400 text-sm">Features Developed</div>
              </div>
            </div>

            {/* Tech Badges */}
            <div className="flex flex-wrap gap-2">
              {techBadges.map((badge) => (
                <span
                  key={badge}
                  className="px-3 py-1 text-xs rounded-full border border-neon-cyan/30 text-neon-cyan bg-neon-cyan/5"
                >
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right - Specializations */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {specializations.map((spec, i) => (
              <motion.div
                key={spec.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className="glass glass-hover rounded-lg p-4 text-center"
              >
                <spec.icon className={`text-2xl mx-auto mb-2 ${spec.color}`} />
                <p className="text-gray-300 text-xs">{spec.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
