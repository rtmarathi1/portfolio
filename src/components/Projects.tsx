"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeading from "./SectionHeading";
import { FaShieldAlt, FaChartLine, FaGlobe, FaDesktop, FaRobot, FaChalkboard, FaMicrochip, FaUserGraduate } from "react-icons/fa";

const projects = [
  {
    icon: FaShieldAlt,
    title: "ThreatOne Enterprise",
    subtitle: "Enterprise Endpoint Detection & Response Platform",
    features: [
      "Antivirus Engine",
      "EDR",
      "XDR",
      "Device Control",
      "Firewall",
      "Threat Intelligence",
      "Sandboxing",
      "AI Detection",
      "Malware Analysis",
      "Behavioral Detection",
      "Real-time Monitoring",
    ],
    tech: "C++ \u2022 Qt6 \u2022 QML \u2022 SQLite \u2022 Python \u2022 Windows API",
  },
  {
    icon: FaChartLine,
    title: "NovaTrade",
    subtitle: "Professional Algorithmic Trading Platform",
    features: [
      "Live Trading",
      "Zerodha Integration",
      "TradingView Charts",
      "EMA Strategy",
      "HHLL Strategy",
      "Portfolio Analytics",
      "Strategy Builder",
      "Backtesting",
      "Paper Trading",
      "Risk Management",
    ],
    tech: "Python \u2022 FastAPI \u2022 React \u2022 PostgreSQL \u2022 WebSocket",
  },
  {
    icon: FaGlobe,
    title: "ThreatNova Security Website",
    subtitle: "Modern Cybersecurity Company Website",
    features: [
      "Interactive UI",
      "AI Chat Assistant",
      "Services",
      "Products",
      "Case Studies",
      "Blog",
      "Careers",
      "Contact Portal",
    ],
    tech: "React \u2022 Next.js \u2022 TailwindCSS",
  },
  {
    icon: FaDesktop,
    title: "ThreatOne Desktop",
    subtitle: "Enterprise Desktop Security Suite",
    features: [
      "Modern Qt UI",
      "Multi-module Dashboard",
      "Security Center",
      "File Scanner",
      "Process Monitor",
      "Registry Protection",
      "USB Protection",
    ],
    tech: "C++ \u2022 Qt6 \u2022 QML \u2022 Windows API",
  },
  {
    icon: FaRobot,
    title: "AI Assistant",
    subtitle: "Enterprise AI Productivity Assistant",
    features: [
      "Chat",
      "Document Analysis",
      "OCR",
      "Code Generation",
      "AI Automation",
      "Workflow Builder",
    ],
    tech: "Python \u2022 React \u2022 OpenAI API \u2022 LangChain",
  },
  {
    icon: FaChalkboard,
    title: "Collaborative Whiteboard",
    subtitle: "Real-time Multi-user Web Application",
    features: [
      "Real-time Collaboration",
      "Interactive UI",
      "Performance Optimization",
      "Scalable Architecture",
      "Accessible Design",
      "Multi-user Support",
    ],
    tech: "HTML \u2022 CSS \u2022 JavaScript \u2022 WebSocket",
  },
  {
    icon: FaMicrochip,
    title: "PCB Management Portal",
    subtitle: "PCB Lifecycle Management System",
    features: [
      "Manufacturing Tracking",
      "Inventory Management",
      "Workflow Management",
      "Responsive Dashboard",
      "Storage Monitoring",
      "Lifecycle Tracking",
    ],
    tech: "HTML \u2022 CSS \u2022 JavaScript \u2022 System Design",
  },
  {
    icon: FaUserGraduate,
    title: "Scholarship Portal",
    subtitle: "Centralized Application Tracking System",
    features: [
      "Eligibility Management",
      "Status Tracking",
      "Intuitive UI",
      "Student Dashboard",
      "Admin Panel",
      "Application Workflow",
    ],
    tech: "HTML \u2022 CSS \u2022 JavaScript",
  },
];

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="projects" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Featured Projects"
          subtitle="Enterprise-grade software products built with passion"
        />

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                    <project.icon className="text-lg text-primary-600" />
                  </div>
                  <h3 className="font-semibold text-slate-900">
                    {project.title}
                  </h3>
                </div>

                <p className="text-slate-500 text-sm mb-4">{project.subtitle}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-2 py-0.5 text-[10px] font-medium rounded bg-slate-100 text-slate-600"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="pt-4 border-t border-slate-100">
                  <p className="text-xs text-primary-600 font-medium">
                    {project.tech}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
