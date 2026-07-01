import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rushikesh Talekar | Cybersecurity Engineer & Full-Stack Developer",
  description:
    "Portfolio of Rushikesh Talekar - Founder, Full-Stack Software Engineer, Cybersecurity Engineer, and AI Developer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-dark-900 text-white font-mono antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
