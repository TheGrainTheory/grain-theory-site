"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const problems = [
  {
    icon: "📉",
    stat: "10–12g",
    label: "Protein in regular atta",
    problem: "Not enough for active lifestyles",
  },
  {
    icon: "⚡",
    stat: "High GI",
    label: "Spikes blood sugar",
    problem: "Dangerous for diabetics & PCOS",
  },
  {
    icon: "🧪",
    stat: "Unknown",
    label: "Additives & bleach",
    problem: "Most brands add chemicals",
  },
  {
    icon: "🌾",
    stat: "1 grain",
    label: "Nutritional diversity",
    problem: "Missing key minerals & fiber",
  },
];

export default function ProblemSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-padding bg-[var(--charcoal)] relative overflow-hidden">
      <div className="absolute inset-0 bg-grain" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-body text-xs tracking-[0.3em] uppercase text-[var(--earth-light)] font-semibold">
            The Problem
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white mt-4 leading-tight">
            Regular atta was made{" "}
            <span className="italic text-[var(--earth-light)]">for another era.</span>
          </h2>
          <p className="font-body text-[var(--stone)] text-lg mt-6 max-w-2xl mx-auto leading-relaxed">
            Today&apos;s India is fighting obesity, diabetes, and protein deficiency — yet we&apos;re
            still eating the same flour our grandparents did. Something had to change.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:bg-white/8 hover:border-[var(--earth)]/40 transition-all duration-300 group"
            >
              <div className="text-4xl mb-4">{p.icon}</div>
              <div className="font-display text-3xl font-bold text-white mb-1">{p.stat}</div>
              <div className="font-body text-sm text-[var(--earth-light)] font-semibold mb-3">{p.label}</div>
              <p className="font-body text-xs text-gray-500 leading-relaxed">{p.problem}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-[var(--earth)]/20 to-[var(--gold)]/20 border border-[var(--earth)]/30 rounded-2xl px-8 py-5">
            <p className="font-display text-xl md:text-2xl text-white italic">
              &ldquo;We built Aarogya Atta to fix exactly this.&rdquo;
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
