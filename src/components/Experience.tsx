"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeading from "./SectionHeading";
import {
  FaBriefcase,
  FaGraduationCap,
  FaCertificate,
  FaCogs,
} from "react-icons/fa";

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

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Experience & Education" />

        <div ref={ref} className="grid md:grid-cols-2 gap-12">
          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="glass rounded-xl p-8 border border-neon-cyan/20">
              <div className="flex items-center gap-3 mb-6">
                <FaBriefcase className="text-neon-cyan text-xl" />
                <h3 className="font-cyber text-xl font-bold text-neon-cyan">
                  Work Experience
                </h3>
              </div>

              <div className="relative pl-6 border-l border-neon-cyan/30">
                <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-neon-cyan shadow-neon-cyan" />
                <div className="mb-2">
                  <span className="text-neon-green text-xs font-mono">
                    Present
                  </span>
                </div>
                <h4 className="text-white font-bold text-lg">
                  Founder & Software Engineer
                </h4>
                <p className="text-neon-purple text-sm font-mono mb-3">
                  ThreatNova Security
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Designing cybersecurity products, AI software, and enterprise
                  solutions focused on innovation, performance, and digital
                  protection.
                </p>
              </div>
            </div>

            {/* Education */}
            <div className="glass rounded-xl p-8 border border-neon-purple/20 mt-6">
              <div className="flex items-center gap-3 mb-6">
                <FaGraduationCap className="text-neon-purple text-xl" />
                <h3 className="font-cyber text-xl font-bold text-neon-purple">
                  Education
                </h3>
              </div>
              <p className="text-white font-bold">Bachelor&apos;s Degree</p>
              <p className="text-gray-400 text-sm">
                Computer Science / Information Technology
              </p>
            </div>
          </motion.div>

          {/* Certifications & Workflow */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Certifications */}
            <div className="glass rounded-xl p-8 border border-neon-green/20 mb-6">
              <div className="flex items-center gap-3 mb-6">
                <FaCertificate className="text-neon-green text-xl" />
                <h3 className="font-cyber text-xl font-bold text-neon-green">
                  Certifications
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {certifications.map((cert) => (
                  <span
                    key={cert}
                    className="px-3 py-1.5 text-xs rounded-md bg-neon-green/10 text-neon-green border border-neon-green/30"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            {/* Workflow */}
            <div className="glass rounded-xl p-8 border border-neon-pink/20">
              <div className="flex items-center gap-3 mb-6">
                <FaCogs className="text-neon-pink text-xl" />
                <h3 className="font-cyber text-xl font-bold text-neon-pink">
                  Development Workflow
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {workflowSteps.map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="px-3 py-1.5 text-xs rounded-md bg-neon-pink/10 text-neon-pink border border-neon-pink/30">
                      {step}
                    </span>
                    {i < workflowSteps.length - 1 && (
                      <span className="text-neon-pink/50 text-xs">&rarr;</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
