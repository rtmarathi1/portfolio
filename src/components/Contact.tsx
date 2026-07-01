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
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "github.com/yourusername",
    href: "https://github.com/yourusername",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/yourusername",
    href: "https://linkedin.com/in/yourusername",
  },
  {
    icon: FaGlobe,
    label: "Portfolio",
    value: "yourdomain.com",
    href: "https://yourdomain.com",
  },
];

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="contact" className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title="Contact"
          subtitle="Let's connect and build something amazing"
        />

        <div ref={ref} className="grid sm:grid-cols-2 gap-5">
          {contactInfo.map((info, i) => (
            <motion.a
              key={info.label}
              href={info.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-slate-50 rounded-xl p-6 flex items-center gap-4 group hover:shadow-md hover:bg-white transition-all duration-200 border border-slate-100"
            >
              <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center group-hover:bg-primary-100 transition-colors duration-200">
                <info.icon className="text-primary-600" />
              </div>
              <div>
                <p className="text-slate-400 text-xs uppercase tracking-wider font-medium">
                  {info.label}
                </p>
                <p className="text-slate-800 text-sm font-medium">{info.value}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
