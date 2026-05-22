"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import ProductCard from "@/components/ui/ProductCard";
import { products } from "@/lib/data";

export default function ProductsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-padding bg-[var(--warm-white)]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
        >
          <div>
            <span className="font-body text-xs tracking-[0.3em] uppercase text-[var(--earth)] font-semibold">
              Our Range
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-[var(--charcoal)] mt-3 leading-tight">
              Flour for every
              <br />
              <span className="italic text-[var(--earth)]">health goal.</span>
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 font-body text-sm text-[var(--stone)] hover:text-[var(--earth)] transition-colors group"
          >
            View all products
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
