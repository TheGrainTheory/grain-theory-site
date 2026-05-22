"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cartStore";

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateQty, total, count } = useCart();

  const handleRazorpay = () => {
    alert("Razorpay integration placeholder — connect your Razorpay Key ID here.");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[var(--warm-white)] z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[var(--parchment)]">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-[var(--earth)]" />
                <span className="font-body font-semibold text-lg">Your Cart</span>
                {count > 0 && (
                  <span className="bg-[var(--forest)] text-white text-xs font-body font-medium px-2 py-0.5 rounded-full">
                    {count}
                  </span>
                )}
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-[var(--parchment)] rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-[var(--stone)]">
                  <ShoppingBag className="w-16 h-16 opacity-30" />
                  <p className="font-body text-center">Your cart is empty.<br />Add some wholesome flours!</p>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-4 p-4 bg-[var(--cream)] rounded-2xl"
                  >
                    <div className="text-3xl">{item.emoji}</div>
                    <div className="flex-1 min-w-0">
                      <p className="font-body font-semibold text-sm truncate">{item.name}</p>
                      <p className="font-body text-xs text-[var(--stone)]">{item.weight}</p>
                      <p className="font-body font-bold text-[var(--earth)] mt-1">₹{item.price}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQty(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-full bg-[var(--parchment)] flex items-center justify-center hover:bg-[var(--earth-light)] transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-body font-semibold w-6 text-center text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQty(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-full bg-[var(--parchment)] flex items-center justify-center hover:bg-[var(--earth-light)] transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1.5 text-[var(--stone)] hover:text-[var(--rust)] transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-[var(--parchment)] space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-body text-[var(--stone)]">Subtotal</span>
                  <span className="font-display text-2xl font-semibold">₹{total.toLocaleString("en-IN")}</span>
                </div>
                <p className="font-body text-xs text-[var(--stone)] text-center">
                  Free shipping on orders above ₹499
                </p>
                <button
                  onClick={handleRazorpay}
                  className="w-full bg-[var(--forest)] text-white font-body font-semibold py-4 rounded-2xl hover:bg-[var(--forest-light)] transition-colors"
                >
                  Proceed to Pay — ₹{total.toLocaleString("en-IN")}
                </button>
                <a
                  href={`https://wa.me/919999999999?text=Hi!%20I%20want%20to%20order%20from%20Aarogya%20Atta.%20My%20cart%20total%20is%20₹${total}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] text-white font-body font-semibold py-4 rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <span>Order via WhatsApp</span>
                </a>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
