"use client";

import { motion } from "framer-motion";

const skills = [
  { name: "React", level: "Expert" },
  { name: "Next.js", level: "Expert" },
  { name: "TypeScript", level: "Advanced" },
  { name: "TailwindCSS", level: "Expert" },
  { name: "Framer Motion", level: "Advanced" },
  { name: "Node.js", level: "Advanced" },
  { name: "PostgreSQL", level: "Intermediate" },
  { name: "UI/UX Design", level: "Expert" },
  { name: "Product Strategy", level: "Intermediate" },
];

export default function Skills() {
  return (
    <section className="section-container">
      <div className="max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <span className="story-chapter-label">Chapter 02</span>
            <h2 className="text-5xl font-bold mb-8">The Arsenal.</h2>
            <p className="text-[var(--text-dim)] text-xl font-light leading-relaxed mb-8">
              A balanced mix of technical engineering and artistic intuition. 
              These are the tools I use to bridge the gap between imagination and reality.
            </p>
            <div className="flex items-center gap-6">
                <div className="flex flex-col">
                    <span className="text-3xl font-bold text-foreground">100+</span>
                    <span className="text-[10px] uppercase tracking-widest text-[var(--text-dim)]">Projects Built</span>
                </div>
                <div className="w-[1px] h-12 bg-foreground/10" />
                <div className="flex flex-col">
                    <span className="text-3xl font-bold text-foreground">5+</span>
                    <span className="text-[10px] uppercase tracking-widest text-[var(--text-dim)]">Years Experience</span>
                </div>
            </div>
          </motion.div>

          <div className="lg:col-span-7 flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5 }}
                className="group relative"
              >
                <div className="px-8 py-4 glass-card border-[var(--glass-border)] hover:border-blue-500/30 transition-colors flex flex-col gap-1">
                    <span className="text-lg font-medium text-foreground/80 group-hover:text-foreground transition-colors">
                        {skill.name}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-blue-500 font-bold">
                        {skill.level}
                    </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/[0.02] rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
}
