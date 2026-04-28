"use client";

import { motion } from "framer-motion";
import { Github, Twitter, Linkedin, ArrowRight } from "lucide-react";

export default function Contact() {
  const socials = [
    { icon: Github, href: "#", label: "Github" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "Linkedin" },
  ];

  return (
    <section id="contact" className="section-container min-h-screen items-center justify-center">
      <div className="relative z-10 w-full max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="story-chapter-label">The Finale</span>
          <h2 className="text-7xl md:text-9xl font-bold mb-10 tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-foreground via-foreground to-foreground/10">
            Let&apos;s talk.
          </h2>
          <p className="text-[var(--text-dim)] text-xl md:text-2xl font-light mb-16 max-w-2xl mx-auto leading-relaxed">
            I&apos;m always looking for new challenges and interesting people to collaborate with.
            Drop me a line if you want to start a story together.
          </p>

          <div className="flex flex-col items-center gap-12">
            <motion.a
              href="mailto:hello@ryqen.dev"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-16 py-6 bg-foreground text-background text-xl font-bold rounded-full flex items-center gap-4 group hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_50px_rgba(255,255,255,0.1)] transition-all duration-500"
            >
              Start a Conversation <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </motion.a>

            <div className="flex items-center gap-2">
              {socials.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ y: -5, backgroundColor: "var(--glass-border)" }}
                  className="p-5 rounded-2xl border border-[var(--glass-border)] text-[var(--text-dim)] hover:text-foreground transition-all flex items-center gap-3 group"
                >
                  <social.icon className="w-5 h-5" />
                  <span className="text-[10px] uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 w-0 group-hover:w-auto transition-all duration-500 overflow-hidden">
                    {social.label}
                  </span>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative footer elements */}
      <div className="absolute bottom-20 left-0 right-0 px-20 flex justify-between items-end opacity-20">
        <div className="text-[10px] uppercase tracking-[0.5em] font-bold">Natakorn Nilto © 2026</div>
        <div className="text-[10px] uppercase tracking-[0.5em] font-bold">Built with Soul</div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-blue-500/[0.03] to-transparent pointer-events-none" />
    </section>
  );
}
