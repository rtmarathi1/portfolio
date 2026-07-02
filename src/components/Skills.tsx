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
  FaSitemap,
} from "react-icons/fa";

const skillCategories = [
  {
    icon: FaCode,
    title: "Programming Languages",
    skills: ["C++", "Python", "JavaScript", "TypeScript", "C", "SQL", "Bash"],
  },
  {
    icon: FaPalette,
    title: "Frontend",
    skills: ["React", "Next.js", "HTML5", "CSS3", "TailwindCSS", "Bootstrap", "Material UI"],
  },
  {
    icon: FaServer,
    title: "Backend",
    skills: ["Node.js", "Express", "FastAPI", "Django", "Flask"],
  },
  {
    icon: FaDesktop,
    title: "Desktop Development",
    skills: ["Qt", "QML", "CMake", "Windows API", "Multithreading"],
  },
  {
    icon: FaDatabase,
    title: "Databases",
    skills: ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "Redis"],
  },
  {
    icon: FaShieldAlt,
    title: "Cybersecurity",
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
      "Web Security",
    ],
  },
  {
    icon: FaRobot,
    title: "AI",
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
    skills: ["Docker", "Git", "GitHub", "Linux", "CI/CD", "Nginx", "Cloud Deployment"],
  },
  {
    icon: FaSitemap,
    title: "Core CS",
    skills: ["Data Structures & Algorithms", "System Design", "Cybersecurity & Web Security"],
  },
];

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="skills" className="py-24 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="Skills & Technologies" />

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <cat.icon className="text-2xl mb-4 text-primary-600" />
              <h3 className="text-sm font-semibold text-slate-900 mb-4">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-1 text-[11px] rounded-md bg-slate-100 text-slate-600 font-medium"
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
