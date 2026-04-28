"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

const events = [
  {
    year: "2024",
    title: "Senior Creative Developer",
    company: "Lumina Labs",
    description: "Leading the development of immersive web experiences and interactive brand stories."
  },
  {
    year: "2022",
    title: "Frontend Engineer",
    company: "Aether Systems",
    description: "Built scalable design systems and high-performance React applications for fintech clients."
  },
  {
    year: "2020",
    title: "UI Designer & Dev",
    company: "Freelance",
    description: "Collaborated with startups globally to define their visual identity and digital presence."
  },
  {
    year: "2018",
    title: "The Genesis",
    company: "Self-taught",
    description: "Started the journey by exploring the infinite possibilities of code and design."
  }
];

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="timeline" ref={containerRef} className="section-container">
      <div className="max-w-5xl mx-auto w-full">
        <div className="mb-32">
          <span className="story-chapter-label">Chapter 04</span>
          <h2 className="text-6xl font-bold mb-6">The Journey.</h2>
          <p className="text-[var(--text-dim)] text-xl font-light max-w-2xl leading-relaxed">
            Every chapter has been a lesson, every challenge an opportunity to grow. 
            This is the path I&apos;ve traveled so far.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Line with Progress */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-foreground/5 -translate-x-1/2">
            <motion.div 
              style={{ scaleY }}
              className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-b from-blue-500 to-purple-500 origin-top shadow-[0_0_15px_rgba(59,130,246,0.5)]"
            />
          </div>

          {events.map((event, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={event.year}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`relative mb-32 flex w-full ${
                  isEven ? "md:flex-row-reverse" : "md:flex-row"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 top-2 w-3 h-3 bg-foreground rounded-full border-2 border-blue-500 z-10 -translate-x-1/2 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                
                {/* Content Area */}
                <div className={`w-full pl-16 md:w-1/2 ${
                  isEven ? "md:pl-20" : "md:pl-0 md:pr-20 md:text-right"
                }`}>
                  <div className="glass-card p-10 hover:border-blue-500/20">
                    <span className="text-sm font-bold text-blue-500 mb-2 block font-mono">
                        [{event.year}]
                    </span>
                    <h3 className="text-2xl font-bold text-foreground mb-2">{event.title}</h3>
                    <p className="text-[var(--text-dim)] text-sm mb-6 font-medium uppercase tracking-widest">
                        {event.company}
                    </p>
                    <p className="text-foreground/60 font-light leading-relaxed text-lg italic">
                        &quot;{event.description}&quot;
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
