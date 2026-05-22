"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { testimonials } from "@/lib/data";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a === 0 ? testimonials.length - 1 : a - 1));
  const next = () => setActive((a) => (a === testimonials.length - 1 ? 0 : a + 1));

  return (
    <section ref={ref} className="section-padding bg-[var(--parchment)] relative overflow-hidden">
      <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-[var(--earth)]/10 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-[var(--forest)]/8 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-body text-xs tracking-[0.3em] uppercase text-[var(--earth)] font-semibold">
            Real Stories
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-[var(--charcoal)] mt-4 leading-tight">
            What our customers{" "}
            <span className="italic text-[var(--earth)]">say.</span>
          </h2>
        </motion.div>

        {/* Featured testimonial */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-3xl mx-auto mb-12"
        >
          <div className="bg-white rounded-3xl p-10 md:p-14 shadow-xl relative">
            <div className="absolute top-8 left-10 font-display text-8xl text-[var(--earth)]/15 leading-none font-bold">
              &ldquo;
            </div>

            <div className="relative">
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[var(--gold)] text-[var(--gold)]" />
                ))}
              </div>

              <motion.p
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="font-display text-2xl md:text-3xl text-[var(--charcoal)] leading-relaxed italic"
              >
                &ldquo;{testimonials[active].text}&rdquo;
              </motion.p>

              <motion.div
                key={`author-${active}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="flex items-center gap-4 mt-8 pt-8 border-t border-[var(--parchment)]"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-body font-bold text-white text-sm"
                  style={{ backgroundColor: "var(--earth)" }}
                >
                  {testimonials[active].avatar}
                </div>
                <div>
                  <p className="font-body font-semibold text-[var(--charcoal)]">{testimonials[active].name}</p>
                  <p className="font-body text-sm text-[var(--stone)]">{testimonials[active].role}</p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-[var(--earth)]/30 flex items-center justify-center hover:bg-[var(--earth)] hover:text-white hover:border-[var(--earth)] transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === active ? "w-6 h-2.5 bg-[var(--earth)]" : "w-2.5 h-2.5 bg-[var(--earth)]/30"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-[var(--earth)]/30 flex items-center justify-center hover:bg-[var(--earth)] hover:text-white hover:border-[var(--earth)] transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mini cards */}
        <div className="hidden md:grid grid-cols-4 gap-4 mt-12">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              onClick={() => setActive(i)}
              className={`text-left p-4 rounded-2xl transition-all duration-300 ${
                i === active
                  ? "bg-white shadow-lg border-2 border-[var(--earth)]/40"
                  : "bg-white/50 border border-[var(--parchment)] hover:bg-white"
              }`}
            >
              <p className="font-body text-xs text-[var(--stone)] line-clamp-2 leading-relaxed">{t.text.slice(0, 80)}…</p>
              <p className="font-body text-xs font-semibold text-[var(--charcoal)] mt-2">{t.name}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
