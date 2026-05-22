"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useCart } from "@/lib/cartStore";
import { ShoppingBag, Check } from "lucide-react";
import { useState } from "react";

interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  mrp: number;
  weight: string;
  badge: string;
  badgeColor: string;
  protein: number;
  fiber: number;
  carbs: number;
  calories: number;
  features: string[];
  color: string;
  emoji: string;
  category: string;
}

const badgeColors: Record<string, string> = {
  forest: "bg-[var(--forest)] text-white",
  gold: "bg-[var(--gold)] text-white",
  rust: "bg-[var(--rust)] text-white",
  earth: "bg-[var(--earth)] text-white",
};

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      weight: product.weight,
      emoji: product.emoji,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group bg-white rounded-3xl overflow-hidden border border-[var(--parchment)] hover:shadow-2xl hover:shadow-black/10 hover:-translate-y-1 transition-all duration-400"
    >
      {/* Product visual */}
      <div
        className="relative h-48 flex items-center justify-center"
        style={{ backgroundColor: `${product.color}15` }}
      >
        {/* Badge */}
        <div className={`absolute top-4 left-4 ${badgeColors[product.badgeColor] || badgeColors.earth} text-xs font-body font-semibold px-3 py-1 rounded-full`}>
          {product.badge}
        </div>

        {/* Discount */}
        <div className="absolute top-4 right-4 bg-[var(--rust)] text-white text-xs font-body font-bold px-2 py-1 rounded-lg">
          -{discount}%
        </div>

        {/* Emoji product visual */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="text-7xl select-none"
        >
          {product.emoji}
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="font-body text-xs tracking-widest uppercase text-[var(--stone)] mb-1">{product.tagline}</p>
        <h3 className="font-display text-2xl font-bold text-[var(--charcoal)] mb-2">{product.name}</h3>
        <p className="font-body text-sm text-[var(--stone)] leading-relaxed mb-4 line-clamp-2">{product.description}</p>

        {/* Macros bar */}
        <div className="flex gap-4 mb-4 p-3 bg-[var(--cream)] rounded-xl">
          {[
            { label: "Protein", value: `${product.protein}g`, color: "var(--forest)" },
            { label: "Fiber", value: `${product.fiber}g`, color: "var(--earth)" },
            { label: "Carbs", value: `${product.carbs}g`, color: "var(--gold)" },
          ].map((m) => (
            <div key={m.label} className="flex-1 text-center">
              <div className="font-body font-bold text-sm" style={{ color: m.color }}>{m.value}</div>
              <div className="font-body text-[10px] text-[var(--stone)] tracking-wide">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-5">
          {product.features.slice(0, 3).map((f) => (
            <span key={f} className="inline-flex items-center gap-1 font-body text-xs text-[var(--forest)] bg-[var(--forest)]/8 px-2.5 py-1 rounded-full">
              <Check className="w-2.5 h-2.5" />
              {f}
            </span>
          ))}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div>
            <span className="font-display text-2xl font-bold text-[var(--charcoal)]">₹{product.price}</span>
            <span className="font-body text-sm text-[var(--stone)] line-through ml-2">₹{product.mrp}</span>
            <p className="font-body text-xs text-[var(--stone)] mt-0.5">{product.weight}</p>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleAdd}
            className={`flex items-center gap-2 font-body font-semibold text-sm px-5 py-3 rounded-2xl transition-all duration-300 ${
              added
                ? "bg-[var(--forest)] text-white"
                : "bg-[var(--earth)] text-white hover:bg-[var(--earth-dark)]"
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                Added!
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                Add
              </>
            )}
          </motion.button>
        </div>

        <Link
          href={`/products#${product.id}`}
          className="block mt-3 text-center font-body text-xs text-[var(--stone)] hover:text-[var(--earth)] transition-colors"
        >
          View details →
        </Link>
      </div>
    </motion.div>
  );
}
