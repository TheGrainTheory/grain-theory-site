"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/lib/cartStore";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/plans", label: "Subscribe" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, setIsOpen } = useCart();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[var(--warm-white)]/95 backdrop-blur-md shadow-sm border-b border-[var(--parchment)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-18 flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span className="font-display text-2xl font-bold text-[var(--charcoal)] tracking-tight group-hover:text-[var(--earth)] transition-colors">
              Aarogya
            </span>
            <span className="font-body text-xs tracking-[0.25em] text-[var(--earth)] uppercase font-medium">
              Atta
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-body text-sm text-[var(--stone)] hover:text-[var(--charcoal)] transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[var(--earth)] group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsOpen(true)}
              className="relative p-2.5 hover:bg-[var(--parchment)] rounded-full transition-colors"
              aria-label="Open cart"
            >
              <ShoppingBag className="w-5 h-5 text-[var(--charcoal)]" />
              {count > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 bg-[var(--earth)] text-white text-[10px] font-body font-bold w-4 h-4 rounded-full flex items-center justify-center"
                >
                  {count}
                </motion.span>
              )}
            </button>

            <Link
              href="/products"
              className="hidden md:flex items-center gap-2 bg-[var(--forest)] text-white font-body text-sm font-medium px-5 py-2.5 rounded-full hover:bg-[var(--forest-light)] transition-colors"
            >
              Shop Now
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2.5 hover:bg-[var(--parchment)] rounded-full transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[66px] left-0 right-0 z-39 bg-[var(--warm-white)] border-b border-[var(--parchment)] shadow-lg overflow-hidden"
            style={{ zIndex: 39 }}
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-body text-lg text-[var(--charcoal)] hover:text-[var(--earth)] transition-colors block py-1"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/products"
                onClick={() => setMobileOpen(false)}
                className="mt-2 bg-[var(--forest)] text-white font-body font-medium px-5 py-3 rounded-full text-center"
              >
                Shop Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
