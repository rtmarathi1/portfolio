"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeading from "./SectionHeading";
import {
  FaDesktop,
  FaGlobe,
  FaShieldAlt,
  FaPlug,
  FaRobot,
  FaCogs,
  FaChartLine,
  FaPaintBrush,
  FaUserShield,
} from "react-icons/fa";

const services = [
  { icon: FaDesktop, title: "Desktop Application Development", color: "text-neon-cyan" },
  { icon: FaGlobe, title: "Web Application Development", color: "text-neon-purple" },
  { icon: FaShieldAlt, title: "Cybersecurity Solutions", color: "text-neon-green" },
  { icon: FaPlug, title: "API Development", color: "text-neon-pink" },
  { icon: FaRobot, title: "AI Integration", color: "text-neon-cyan" },
  { icon: FaCogs, title: "Automation Solutions", color: "text-neon-purple" },
  { icon: FaChartLine, title: "Trading Software Development", color: "text-neon-green" },
  { icon: FaPaintBrush, title: "UI/UX Design", color: "text-neon-pink" },
  { icon: FaUserShield, title: "Security Consulting", color: "text-neon-cyan" },
];

export default function Services() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Services"
          subtitle="Delivering high-quality software solutions"
        />

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass glass-hover rounded-xl p-6 text-center group cursor-default"
            >
              <service.icon
                className={`text-3xl mx-auto mb-4 ${service.color} group-hover:scale-110 transition-transform`}
              />
              <h3 className="text-white font-semibold text-sm">
                {service.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
