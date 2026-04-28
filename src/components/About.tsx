"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="section-container">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="story-chapter-label">Chapter 01</span>
          <h2 className="text-5xl md:text-6xl font-bold mb-10 leading-tight">
            Design is not just <br />
            <span className="text-foreground/40 italic">how it looks.</span>
          </h2>

          <div className="space-y-8 text-xl text-foreground/50 leading-relaxed font-light">
            <p>
              I believe every digital product should tell a story. My journey began with a simple curiosity:
              &quot;How can we make code feel human?&quot;
            </p>
            <p>
              Through years of refining my craft, I&apos;ve learned that the best interfaces are those that
              disappear, leaving only the experience behind. I don&apos;t just build websites; I create
              narrative environments.
            </p>
            <div className="pt-6 flex items-center gap-4 text-foreground text-sm font-medium tracking-widest uppercase">
              <div className="w-12 h-[1px] bg-blue-500" />
              Minimalism / Purpose / Soul
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[4/5] max-w-md mx-auto lg:ml-auto group"
        >
          <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-[2rem] blur-2xl opacity-50 group-hover:opacity-80 transition-opacity duration-700" />
          <div className="relative z-10 glass-card w-full h-full overflow-hidden shadow-2xl">
            <Image
              src="/assets/hero-bg.png"
              alt="Digital Narrative"
              fill
              className="object-cover opacity-70 group-hover:scale-105 transition-transform duration-1000 ease-out"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />

            <div className="absolute bottom-8 left-8 right-8">
              <div className="h-[1px] w-full bg-foreground/20 mb-4" />
              <div className="flex justify-between items-center text-[10px] uppercase tracking-[0.2em] text-foreground/60">
                <span>Authentic Design</span>
                <span>© 2024</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
