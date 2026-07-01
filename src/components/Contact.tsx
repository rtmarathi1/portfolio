"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeading from "./SectionHeading";
import { FaEnvelope, FaGithub, FaLinkedin, FaGlobe } from "react-icons/fa";

const contactInfo = [
  {
    icon: FaEnvelope,
    label: "Email",
    value: "your@email.com",
    href: "mailto:your@email.com",
    color: "text-neon-cyan",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "github.com/yourusername",
    href: "https://github.com/yourusername",
    color: "text-neon-purple",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/yourusername",
    href: "https://linkedin.com/in/yourusername",
    color: "text-neon-green",
  },
  {
    icon: FaGlobe,
    label: "Portfolio",
    value: "yourdomain.com",
    href: "https://yourdomain.com",
    color: "text-neon-pink",
  },
];

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title="Contact"
          subtitle="Let's connect and build something amazing"
        />

        <div ref={ref} className="grid sm:grid-cols-2 gap-6">
          {contactInfo.map((info, i) => (
            <motion.a
              key={info.label}
              href={info.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass glass-hover rounded-xl p-6 flex items-center gap-4 group"
            >
              <info.icon
                className={`text-2xl ${info.color} group-hover:scale-110 transition-transform`}
              />
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider">
                  {info.label}
                </p>
                <p className="text-white text-sm font-mono">{info.value}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
