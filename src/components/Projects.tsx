"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: "01",
    title: "Ethereal Commerce",
    category: "Product Design / Development",
    description: "A luxury shopping experience focused on fluid motion and high-end aesthetics.",
    color: "from-blue-500/20 to-transparent",
    link: "#"
  },
  {
    id: "02",
    title: "Aether Dashboard",
    category: "Web Application",
    description: "Real-time analytics for modern startups with a focus on data clarity and speed.",
    color: "from-purple-500/20 to-transparent",
    link: "#"
  },
  {
    id: "03",
    title: "Pulse Social",
    category: "Interaction Design",
    description: "A social platform that redefines how we connect through meaningful interactions.",
    color: "from-emerald-500/20 to-transparent",
    link: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section-container">
      <div className="mb-24">
        <span className="story-chapter-label">Chapter 03</span>
        <h2 className="text-6xl font-bold mb-6">Selected Works.</h2>
        <p className="text-[var(--text-dim)] text-xl font-light max-w-2xl leading-relaxed">
          Each project is a unique story, meticulously crafted to solve complex problems 
          with elegant simplicity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="group relative"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-all duration-700 rounded-[2.5rem] -z-10 blur-xl`} />
            
            <a href={project.link} className="block glass-card p-10 h-full relative overflow-hidden group-hover:border-foreground/20">
              <div className="absolute top-0 right-0 p-8">
                <ArrowUpRight className="w-6 h-6 text-foreground/20 group-hover:text-foreground group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>
              
              <div className="mb-12">
                <span className="text-4xl font-bold text-foreground/5 font-mono mb-4 block group-hover:text-blue-500/20 transition-colors">
                    {project.id}
                </span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-blue-500 font-bold">
                    {project.category}
                </span>
              </div>
              
              <h3 className="text-3xl font-bold mb-6 text-foreground/90">{project.title}</h3>
              <p className="text-[var(--text-dim)] font-light leading-relaxed mb-10 group-hover:text-foreground/60 transition-colors">
                {project.description}
              </p>
              
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold text-foreground/20 group-hover:text-foreground/80 transition-all">
                Explore Case Study
              </div>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
