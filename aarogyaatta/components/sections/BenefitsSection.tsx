"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const benefits = [
  {
    icon: "🔬",
    title: "Science-Backed Nutrition",
    description: "Every blend is developed with food scientists and certified nutritionists. Tested in NABL-accredited labs.",
  },
  {
    icon: "🌿",
    title: "Clean Ingredients Only",
    description: "No bleaching agents, no preservatives, no artificial colours. What you see on the label is what you get.",
  },
  {
    icon: "💪",
    title: "3× More Protein",
    description: "Our high-protein atta delivers up to 30g protein per 100g — 3× the standard. Every roti counts toward your goals.",
  },
  {
    icon: "🩺",
    title: "Clinically Formulated",
    description: "Our diabetic care atta has a GI of 38. Lower than regular atta's 70. Validated with clinical blood glucose tests.",
  },
  {
    icon: "📦",
    title: "Farm to Flour Traceability",
    description: "We source hard wheat from select farms in Punjab and MP. Full supply chain transparency, batch-by-batch.",
  },
  {
    icon: "♻️",
    title: "Sustainable Packaging",
    description: "Resealable zip-lock bags with 70% recycled material. Food-safe, moisture-proof, and better for the planet.",
  },
];

export default function BenefitsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-padding bg-[var(--cream)] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-[var(--earth)]/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-body text-xs tracking-[0.3em] uppercase text-[var(--earth)] font-semibold">
            Why Aarogya Atta
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-[var(--charcoal)] mt-4 leading-tight">
            The difference is in{" "}
            <span className="italic text-[var(--earth)]">every grain.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-3xl p-8 h-full border border-[var(--parchment)] hover:border-[var(--earth)]/40 hover:shadow-xl hover:shadow-[var(--earth)]/10 transition-all duration-400">
                <div className="text-4xl mb-5">{b.icon}</div>
                <h3 className="font-display text-2xl font-bold text-[var(--charcoal)] mb-3">{b.title}</h3>
                <p className="font-body text-sm text-[var(--stone)] leading-relaxed">{b.description}</p>

                <div className="mt-6 flex items-center gap-2 text-[var(--earth)] group-hover:gap-3 transition-all">
                  <div className="w-6 h-px bg-[var(--earth)]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
