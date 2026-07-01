"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeading from "./SectionHeading";
import { FaShieldAlt, FaChartLine, FaGlobe, FaDesktop, FaRobot } from "react-icons/fa";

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
    color: "from-neon-cyan/20 to-neon-purple/20",
    borderColor: "border-neon-cyan/30",
    accentColor: "text-neon-cyan",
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
    color: "from-neon-purple/20 to-neon-pink/20",
    borderColor: "border-neon-purple/30",
    accentColor: "text-neon-purple",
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
    color: "from-neon-green/20 to-neon-cyan/20",
    borderColor: "border-neon-green/30",
    accentColor: "text-neon-green",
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
    color: "from-neon-pink/20 to-neon-purple/20",
    borderColor: "border-neon-pink/30",
    accentColor: "text-neon-pink",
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
    color: "from-neon-cyan/20 to-neon-green/20",
    borderColor: "border-neon-cyan/30",
    accentColor: "text-neon-cyan",
  },
];

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="projects" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Featured Projects"
          subtitle="Enterprise-grade software products built with passion"
        />

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`glass glass-hover rounded-xl overflow-hidden border ${project.borderColor} group`}
            >
              {/* Header gradient */}
              <div
                className={`h-2 bg-gradient-to-r ${project.color}`}
              />

              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <project.icon
                    className={`text-2xl ${project.accentColor}`}
                  />
                  <h3 className="font-cyber text-lg font-bold text-white">
                    {project.title}
                  </h3>
                </div>

                <p className="text-gray-400 text-sm mb-4">{project.subtitle}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-2 py-0.5 text-[10px] rounded bg-dark-700 text-gray-400 border border-gray-700/50"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className={`text-xs font-mono ${project.accentColor} mt-auto`}>
                  {project.tech}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
