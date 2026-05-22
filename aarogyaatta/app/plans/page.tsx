"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { plans } from "@/lib/data";
import WhatsAppCTA from "@/components/sections/WhatsAppCTA";

export default function PlansPage() {
  const handleSubscribe = (planName: string) => {
    alert(`Razorpay subscription placeholder for ${planName} plan. Connect your Razorpay Subscription API here.`);
  };

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 px-6 lg:px-12 bg-[var(--warm-white)] text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto"
        >
          <span className="font-body text-xs tracking-[0.3em] uppercase text-[var(--earth)] font-semibold">
            Subscribe & Save
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-[var(--charcoal)] mt-4 mb-6 leading-tight">
            Never run out.<br />
            <span className="italic text-[var(--earth)]">Always save more.</span>
          </h1>
          <p className="font-body text-lg text-[var(--stone)] leading-relaxed">
            Subscribe and save up to 25%. Flexible deliveries, free shipping, and expert nutrition support — cancel anytime.
          </p>
        </motion.div>
      </section>

      {/* Plans */}
      <section className="pb-20 px-6 lg:px-12 bg-[var(--warm-white)]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative rounded-3xl p-8 flex flex-col ${
                  plan.popular
                    ? "bg-[var(--forest)] text-white shadow-2xl shadow-[var(--forest)]/30 scale-105"
                    : "bg-white border border-[var(--parchment)]"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--gold)] text-white text-xs font-body font-bold px-4 py-1.5 rounded-full">
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <div className={`inline-block text-xs font-body font-semibold px-3 py-1 rounded-full mb-3 ${
                    plan.popular ? "bg-white/20 text-white" : "bg-[var(--earth)]/10 text-[var(--earth)]"
                  }`}>
                    {plan.saves}
                  </div>
                  <h2 className={`font-display text-3xl font-bold mb-2 ${plan.popular ? "text-white" : "text-[var(--charcoal)]"}`}>
                    {plan.name}
                  </h2>
                  <p className={`font-body text-sm leading-relaxed ${plan.popular ? "text-white/70" : "text-[var(--stone)]"}`}>
                    {plan.description}
                  </p>
                </div>

                <div className="mb-6">
                  <span className={`font-display text-5xl font-bold ${plan.popular ? "text-white" : "text-[var(--charcoal)]"}`}>
                    ₹{plan.price}
                  </span>
                  <span className={`font-body text-sm ml-2 ${plan.popular ? "text-white/60" : "text-[var(--stone)]"}`}>
                    / month
                  </span>
                </div>

                {/* Products included */}
                <div className="mb-6">
                  <p className={`font-body text-xs font-semibold tracking-widest uppercase mb-3 ${plan.popular ? "text-white/60" : "text-[var(--stone)]"}`}>
                    Includes
                  </p>
                  <ul className="space-y-2">
                    {plan.products.map((p) => (
                      <li key={p} className={`font-body text-sm flex items-start gap-2 ${plan.popular ? "text-white/80" : "text-[var(--charcoal)]"}`}>
                        <span className="mt-0.5">🌾</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Features */}
                <div className="flex-1 mb-8">
                  <p className={`font-body text-xs font-semibold tracking-widest uppercase mb-3 ${plan.popular ? "text-white/60" : "text-[var(--stone)]"}`}>
                    Features
                  </p>
                  <ul className="space-y-2.5">
                    {plan.features.map((f) => (
                      <li key={f} className={`font-body text-sm flex items-center gap-2 ${plan.popular ? "text-white/80" : "text-[var(--stone)]"}`}>
                        <Check className={`w-4 h-4 flex-shrink-0 ${plan.popular ? "text-[var(--earth-light)]" : "text-[var(--forest)]"}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleSubscribe(plan.name)}
                  className={`w-full font-body font-bold py-4 rounded-2xl transition-all duration-300 ${
                    plan.popular
                      ? "bg-white text-[var(--forest)] hover:bg-[var(--cream)]"
                      : "bg-[var(--forest)] text-white hover:bg-[var(--forest-light)]"
                  }`}
                >
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center mt-12"
          >
            <p className="font-body text-sm text-[var(--stone)]">
              All plans include free delivery above ₹499. Cancel or pause anytime.
              Questions?{" "}
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--earth)] hover:underline font-semibold"
              >
                WhatsApp us →
              </a>
            </p>
          </motion.div>
        </div>
      </section>

      <WhatsAppCTA />
    </>
  );
}
