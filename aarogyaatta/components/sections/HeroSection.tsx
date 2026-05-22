"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[var(--cream)]">
      {/* Background texture */}
      <div className="absolute inset-0 bg-grain opacity-60" />

      {/* Decorative circles */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[var(--earth)]/8 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[var(--forest)]/6 blur-3xl" />

      {/* Floating grain badge */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-32 right-8 md:right-24 w-24 h-24 md:w-32 md:h-32 bg-[var(--parchment)] rounded-full flex flex-col items-center justify-center shadow-xl border border-[var(--earth-light)]/30"
      >
        <span className="text-3xl md:text-4xl">🌾</span>
        <span className="font-body text-[9px] md:text-[10px] text-[var(--earth)] font-semibold tracking-wide mt-1">100% NATURAL</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-40 right-16 md:right-48 w-16 h-16 md:w-20 md:h-20 bg-[var(--forest)]/10 rounded-full flex items-center justify-center border border-[var(--forest)]/20"
      >
        <span className="text-xl md:text-2xl">💪</span>
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-28 pb-20">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 mb-8"
          >
            <span className="w-8 h-px bg-[var(--earth)]" />
            <span className="font-body text-xs tracking-[0.3em] uppercase text-[var(--earth)] font-semibold">
              Premium Functional Flour
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-bold leading-[1.05] text-[var(--charcoal)]"
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
          >
            Your roti.{" "}
            <span className="italic text-[var(--earth)]">Reimagined</span>
            <br />
            for modern India.
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="font-body text-lg md:text-xl text-[var(--stone)] mt-8 max-w-xl leading-relaxed"
          >
            High-protein atta. Multigrain blends. Diabetic-care flour.
            Science-backed nutrition in every roti — crafted for gym-goers,
            families & health-conscious India.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 mt-10"
          >
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-3 bg-[var(--forest)] text-white font-body font-semibold text-base px-8 py-4 rounded-full hover:bg-[var(--forest-light)] transition-all duration-300 hover:shadow-lg hover:shadow-[var(--forest)]/20 hover:-translate-y-0.5"
            >
              Shop Flours
              <span className="text-lg">→</span>
            </Link>
            <Link
              href="/plans"
              className="inline-flex items-center justify-center gap-3 bg-white border border-[var(--parchment)] text-[var(--charcoal)] font-body font-medium text-base px-8 py-4 rounded-full hover:border-[var(--earth)] hover:shadow-md transition-all duration-300"
            >
              View Plans
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-wrap gap-6 mt-12 pt-12 border-t border-[var(--parchment)]"
          >
            {[
              { icon: "🔬", label: "Lab Tested" },
              { icon: "✅", label: "FSSAI Approved" },
              { icon: "🚫", label: "No Preservatives" },
              { icon: "🇮🇳", label: "Made in India" },
            ].map((badge) => (
              <div key={badge.label} className="flex items-center gap-2">
                <span className="text-lg">{badge.icon}</span>
                <span className="font-body text-sm text-[var(--stone)] font-medium">{badge.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-body text-xs text-[var(--stone)] tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-[var(--stone)] to-transparent"
        />
      </motion.div>
    </section>
  );
}
