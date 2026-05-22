"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const comparisons = [
  {
    label: "Protein",
    aarogya: 30,
    regular: 12,
    max: 35,
    unit: "g",
    color: "var(--forest)",
  },
  {
    label: "Fiber",
    aarogya: 12,
    regular: 3,
    max: 15,
    unit: "g",
    color: "var(--earth)",
  },
  {
    label: "Glycemic Index",
    aarogya: 38,
    regular: 70,
    max: 100,
    unit: "",
    color: "var(--rust)",
    lowerIsBetter: true,
  },
  {
    label: "Calories",
    aarogya: 320,
    regular: 350,
    max: 400,
    unit: "kcal",
    color: "var(--gold)",
    lowerIsBetter: true,
  },
];

function ComparisonBar({
  value,
  max,
  color,
  delay,
  lowerIsBetter = false,
}: {
  value: number;
  max: number;
  color: string;
  delay: number;
  lowerIsBetter?: boolean;
}) {
  const pct = (value / max) * 100;
  const isGood = lowerIsBetter ? value < max * 0.5 : value > max * 0.4;

  return (
    <div className="flex items-center gap-3 w-full">
      <div className="flex-1 h-3 bg-[var(--parchment)] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ backgroundColor: isGood ? color : "#E8937A" }}
        />
      </div>
      <span className="font-body font-bold text-sm w-10 text-right" style={{ color }}>
        {value}
      </span>
    </div>
  );
}

export default function NutritionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-padding bg-[var(--warm-white)]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-body text-xs tracking-[0.3em] uppercase text-[var(--earth)] font-semibold">
            The Numbers Don&apos;t Lie
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-[var(--charcoal)] mt-4 leading-tight">
            See the{" "}
            <span className="italic text-[var(--earth)]">difference</span> clearly.
          </h2>
          <p className="font-body text-[var(--stone)] text-lg mt-6 max-w-xl mx-auto">
            Per 100g comparison: Aarogya High Protein Atta vs. leading regular atta brand.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {comparisons.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white rounded-3xl p-8 border border-[var(--parchment)]"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-2xl font-bold text-[var(--charcoal)]">{item.label}</h3>
                {item.lowerIsBetter && (
                  <span className="font-body text-xs text-[var(--stone)] bg-[var(--parchment)] px-3 py-1 rounded-full">
                    Lower is better
                  </span>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-body text-sm font-semibold text-[var(--forest)]">Aarogya Atta</span>
                  </div>
                  <ComparisonBar
                    value={item.aarogya}
                    max={item.max}
                    color={item.color}
                    delay={i * 0.1 + 0.3}
                    lowerIsBetter={item.lowerIsBetter}
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-body text-sm text-[var(--stone)]">Regular Atta</span>
                  </div>
                  <ComparisonBar
                    value={item.regular}
                    max={item.max}
                    color="#D1C5B8"
                    delay={i * 0.1 + 0.45}
                    lowerIsBetter={!item.lowerIsBetter}
                  />
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-[var(--parchment)]">
                <p className="font-body text-xs text-[var(--stone)]">
                  {item.lowerIsBetter
                    ? `${Math.round(((item.regular - item.aarogya) / item.regular) * 100)}% lower — a significant improvement`
                    : `${Math.round(((item.aarogya - item.regular) / item.regular) * 100)}% more ${item.label.toLowerCase()} per serving`}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Source note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="font-body text-xs text-[var(--stone)] text-center mt-8"
        >
          * Values are per 100g. Source: FSSAI nutritional database & in-house lab testing (NABL certified lab, 2024).
        </motion.p>
      </div>
    </section>
  );
}
