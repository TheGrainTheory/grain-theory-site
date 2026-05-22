"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import ProductCard from "@/components/ui/ProductCard";
import WhatsAppCTA from "@/components/sections/WhatsAppCTA";
import { products } from "@/lib/data";

const categories = [
  { id: "all", label: "All Products" },
  { id: "protein", label: "High Protein" },
  { id: "multigrain", label: "Multigrain" },
  { id: "diabetic", label: "Diabetic Care" },
  { id: "keto", label: "Keto" },
];

export default function ProductsPage() {
  const [active, setActive] = useState("all");
  const filtered = active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-14 px-6 lg:px-12 bg-[var(--warm-white)]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-body text-xs tracking-[0.3em] uppercase text-[var(--earth)] font-semibold">
              Our Range
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-[var(--charcoal)] mt-4 mb-6 leading-tight">
              Premium Flours.<br />
              <span className="italic text-[var(--earth)]">Every Goal.</span>
            </h1>
            <p className="font-body text-lg text-[var(--stone)] max-w-xl leading-relaxed">
              From gym-optimised protein atta to clinically-backed diabetic care flour — find the right flour for your health journey.
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-3 mt-10"
          >
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`font-body text-sm px-5 py-2.5 rounded-full transition-all duration-300 ${
                  active === c.id
                    ? "bg-[var(--forest)] text-white shadow-md"
                    : "bg-white border border-[var(--parchment)] text-[var(--stone)] hover:border-[var(--earth)]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Products grid */}
      <section className="px-6 lg:px-12 pb-20 bg-[var(--warm-white)]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6"
          >
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="font-body text-[var(--stone)]">No products in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      <WhatsAppCTA />
    </>
  );
}
