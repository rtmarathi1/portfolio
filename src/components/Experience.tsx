"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeading from "./SectionHeading";
import {
  FaBriefcase,
  FaGraduationCap,
  FaCertificate,
  FaCogs,
  FaLanguage,
} from "react-icons/fa";

const experiences = [
  {
    period: "Present",
    title: "Founder & Software Engineer",
    company: "ThreatNova Security",
    description:
      "Designing cybersecurity products, AI software, and enterprise solutions focused on innovation, performance, and digital protection.",
  },
  {
    period: "Oct 2025 - Jan 2026",
    title: "Research Trainee",
    company: "ISRO, Ahmedabad",
    description:
      "Designed and optimized workflow systems improving operational efficiency. Assisted in development and integration of internal data systems. Enhanced system architecture and data flow reliability. Collaborated on mission-critical engineering projects.",
  },
  {
    period: "Dec 2023 - Aug 2025",
    title: "Research Intern / Developer",
    company: "SCOPE, Parul University",
    description:
      "Built UI components and improved user experience across web platforms. Developed internal tools and contributed to web application features. Worked on system optimization and research-based improvements.",
  },
  {
    period: "Jun 2023 - Aug 2023",
    title: "Web Developer Intern",
    company: "XarrowAI Industries",
    description:
      "Developed responsive web applications using HTML, CSS, JavaScript. Fixed bugs and improved performance and usability. Ensured cross-browser compatibility and stability.",
  },
];

const workflowSteps = [
  "Research",
  "Architecture",
  "UI/UX Design",
  "Development",
  "Testing",
  "Security Audit",
  "Deployment",
  "Maintenance",
];

const certifications = [
  "Google Cybersecurity",
  "Microsoft Security",
  "AWS Cloud",
  "Ethical Hacking",
  "Linux",
  "Python",
  "Networking",
];

const languages = ["Marathi", "Hindi", "English"];

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="py-24 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="Experience & Education" />

        <div ref={ref} className="grid md:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Experience */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                  <FaBriefcase className="text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Work Experience
                </h3>
              </div>

              <div className="space-y-6">
                {experiences.map((exp, i) => (
                  <div
                    key={i}
                    className="relative pl-6 border-l-2 border-primary-200"
                  >
                    <div className="absolute -left-[7px] top-0 w-3 h-3 rounded-full bg-primary-600" />
                    <div className="mb-2">
                      <span className="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-0.5 rounded-full">
                        {exp.period}
                      </span>
                    </div>
                    <h4 className="text-slate-900 font-semibold text-base mt-2">
                      {exp.title}
                    </h4>
                    <p className="text-primary-600 text-sm font-medium mb-3">
                      {exp.company}
                    </p>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-xl p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                  <FaGraduationCap className="text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Education
                </h3>
              </div>
              <p className="text-slate-900 font-medium">
                B.Tech in Computer Science
              </p>
              <p className="text-primary-600 text-sm font-medium">
                Parul University
              </p>
              <p className="text-slate-500 text-sm">2022 - 2026</p>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="bg-white rounded-xl p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                  <FaCertificate className="text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Certifications
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {certifications.map((cert) => (
                  <span
                    key={cert}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-100 text-slate-700"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Workflow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                  <FaCogs className="text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Development Workflow
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {workflowSteps.map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="px-3 py-1.5 text-xs font-medium rounded-lg bg-primary-50 text-primary-700">
                      {step}
                    </span>
                    {i < workflowSteps.length - 1 && (
                      <span className="text-slate-300 text-xs">&rarr;</span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="bg-white rounded-xl p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                  <FaLanguage className="text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Languages
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-100 text-slate-700"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
