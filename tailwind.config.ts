import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          cyan: "#00f0ff",
          purple: "#b000ff",
          pink: "#ff00e5",
          green: "#39ff14",
          blue: "#4d4dff",
        },
        dark: {
          900: "#0a0a0f",
          800: "#0f0f1a",
          700: "#151525",
          600: "#1a1a2e",
        },
      },
      fontFamily: {
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
        cyber: ["Orbitron", "sans-serif"],
      },
      animation: {
        "glitch": "glitch 2s infinite",
        "glitch-2": "glitch2 2s infinite",
        "scan": "scan 4s linear infinite",
        "neon-pulse": "neonPulse 2s ease-in-out infinite alternate",
        "float": "float 6s ease-in-out infinite",
        "cyber-line": "cyberLine 2s linear infinite",
      },
      keyframes: {
        glitch: {
          "0%, 100%": { transform: "translate(0)" },
          "20%": { transform: "translate(-2px, 2px)" },
          "40%": { transform: "translate(-2px, -2px)" },
          "60%": { transform: "translate(2px, 2px)" },
          "80%": { transform: "translate(2px, -2px)" },
        },
        glitch2: {
          "0%, 100%": { transform: "translate(0)", opacity: "0.8" },
          "20%": { transform: "translate(3px, -1px)", opacity: "0.6" },
          "40%": { transform: "translate(-3px, 1px)", opacity: "0.8" },
          "60%": { transform: "translate(1px, 3px)", opacity: "0.6" },
          "80%": { transform: "translate(-1px, -3px)", opacity: "0.8" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        neonPulse: {
          "0%": { textShadow: "0 0 7px #00f0ff, 0 0 10px #00f0ff, 0 0 21px #00f0ff" },
          "100%": { textShadow: "0 0 4px #00f0ff, 0 0 7px #00f0ff, 0 0 15px #00f0ff" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        cyberLine: {
          "0%": { left: "-100%" },
          "100%": { left: "100%" },
        },
      },
      boxShadow: {
        "neon-cyan": "0 0 5px #00f0ff, 0 0 20px #00f0ff, 0 0 40px #00f0ff",
        "neon-purple": "0 0 5px #b000ff, 0 0 20px #b000ff, 0 0 40px #b000ff",
        "neon-pink": "0 0 5px #ff00e5, 0 0 20px #ff00e5, 0 0 40px #ff00e5",
        "neon-green": "0 0 5px #39ff14, 0 0 20px #39ff14, 0 0 40px #39ff14",
      },
    },
  },
  plugins: [],
};

export default config;
