"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeading from "./SectionHeading";
import {
  FaCode,
  FaPalette,
  FaServer,
  FaDesktop,
  FaDatabase,
  FaShieldAlt,
  FaRobot,
  FaDocker,
} from "react-icons/fa";

const skillCategories = [
  {
    icon: FaCode,
    title: "Programming Languages",
    color: "text-neon-cyan",
    borderColor: "border-neon-cyan/30",
    skills: ["C++", "Python", "JavaScript", "TypeScript", "C", "SQL", "Bash"],
  },
  {
    icon: FaPalette,
    title: "Frontend",
    color: "text-neon-purple",
    borderColor: "border-neon-purple/30",
    skills: [
      "React",
      "Next.js",
      "HTML5",
      "CSS3",
      "TailwindCSS",
      "Bootstrap",
      "Material UI",
    ],
  },
  {
    icon: FaServer,
    title: "Backend",
    color: "text-neon-green",
    borderColor: "border-neon-green/30",
    skills: ["Node.js", "Express", "FastAPI", "Django", "Flask"],
  },
  {
    icon: FaDesktop,
    title: "Desktop Development",
    color: "text-neon-pink",
    borderColor: "border-neon-pink/30",
    skills: ["Qt", "QML", "CMake", "Windows API", "Multithreading"],
  },
  {
    icon: FaDatabase,
    title: "Databases",
    color: "text-neon-cyan",
    borderColor: "border-neon-cyan/30",
    skills: ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "Redis"],
  },
  {
    icon: FaShieldAlt,
    title: "Cybersecurity",
    color: "text-neon-purple",
    borderColor: "border-neon-purple/30",
    skills: [
      "Malware Detection",
      "Threat Intelligence",
      "EDR",
      "XDR",
      "Digital Forensics",
      "SIEM",
      "YARA",
      "VirusTotal Integration",
      "Network Security",
      "Threat Hunting",
    ],
  },
  {
    icon: FaRobot,
    title: "AI",
    color: "text-neon-green",
    borderColor: "border-neon-green/30",
    skills: [
      "OpenAI API",
      "Local LLM",
      "AI Assistants",
      "RAG",
      "Machine Learning",
      "LangChain",
      "Prompt Engineering",
    ],
  },
  {
    icon: FaDocker,
    title: "DevOps",
    color: "text-neon-pink",
    borderColor: "border-neon-pink/30",
    skills: ["Docker", "Git", "GitHub", "Linux", "CI/CD", "Nginx", "Cloud Deployment"],
  },
];

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Skills & Technologies" />

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`glass glass-hover rounded-xl p-6 border ${cat.borderColor}`}
            >
              <cat.icon className={`text-3xl mb-4 ${cat.color}`} />
              <h3 className={`font-cyber text-sm font-bold mb-4 ${cat.color}`}>
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-1 text-[10px] rounded bg-dark-700 text-gray-300 border border-gray-700/50"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
