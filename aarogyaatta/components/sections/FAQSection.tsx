"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { faqs } from "@/lib/data";
import { Plus, Minus } from "lucide-react";

export default function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section ref={ref} className="section-padding bg-[var(--cream)]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="font-body text-xs tracking-[0.3em] uppercase text-[var(--earth)] font-semibold">
            Questions
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--charcoal)] mt-4 leading-tight">
            Got questions?{" "}
            <span className="italic text-[var(--earth)]">We&apos;ve got answers.</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`bg-white rounded-2xl border overflow-hidden transition-all duration-300 ${
                open === i ? "border-[var(--earth)]/50 shadow-md" : "border-[var(--parchment)]"
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-6 text-left"
              >
                <span className="font-body font-semibold text-[var(--charcoal)] text-base leading-snug">
                  {faq.question}
                </span>
                <div className="flex-shrink-0">
                  {open === i ? (
                    <div className="w-7 h-7 rounded-full bg-[var(--earth)] flex items-center justify-center">
                      <Minus className="w-3.5 h-3.5 text-white" />
                    </div>
                  ) : (
                    <div className="w-7 h-7 rounded-full border border-[var(--parchment)] flex items-center justify-center">
                      <Plus className="w-3.5 h-3.5 text-[var(--stone)]" />
                    </div>
                  )}
                </div>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="font-body text-sm text-[var(--stone)] leading-relaxed px-6 pb-6">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="font-body text-sm text-[var(--stone)]">
            Still have questions?{" "}
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--earth)] font-semibold hover:underline"
            >
              Chat with us on WhatsApp →
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
