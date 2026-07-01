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
  { icon: FaDesktop, title: "Desktop Application Development" },
  { icon: FaGlobe, title: "Web Application Development" },
  { icon: FaShieldAlt, title: "Cybersecurity Solutions" },
  { icon: FaPlug, title: "API Development" },
  { icon: FaRobot, title: "AI Integration" },
  { icon: FaCogs, title: "Automation Solutions" },
  { icon: FaChartLine, title: "Trading Software Development" },
  { icon: FaPaintBrush, title: "UI/UX Design" },
  { icon: FaUserShield, title: "Security Consulting" },
];

export default function Services() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Services"
          subtitle="Delivering high-quality software solutions"
        />

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="bg-slate-50 rounded-xl p-6 text-center hover:shadow-md hover:bg-white transition-all duration-200 group"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary-50 flex items-center justify-center group-hover:bg-primary-100 transition-colors duration-200">
                <service.icon className="text-xl text-primary-600" />
              </div>
              <h3 className="text-slate-800 font-medium text-sm">
                {service.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
