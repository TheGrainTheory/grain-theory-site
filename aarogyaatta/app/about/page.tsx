"use client";
import { motion } from "framer-motion";
import WhatsAppCTA from "@/components/sections/WhatsAppCTA";

const timeline = [
  {
    year: "2021",
    title: "The Diagnosis",
    desc: "Founder Aryan Mehra's father was diagnosed with Type 2 diabetes. The search for a low-GI flour that actually tasted good began.",
  },
  {
    year: "2022",
    title: "The Lab",
    desc: "18 months of R&D with food technologists from IIT Bombay. 47 formulations. Countless roti-tasting sessions with families.",
  },
  {
    year: "2023",
    title: "The Launch",
    desc: "Aarogya Atta launched with 3 SKUs in Mumbai. Sold 500 kg in the first week through WhatsApp and Instagram alone.",
  },
  {
    year: "2024",
    title: "The Movement",
    desc: "Pan-India shipping. 15,000+ happy customers. Featured in Times of India, Healthshots, and Better India. Growing every month.",
  },
];

const values = [
  { icon: "🔬", title: "Science First", desc: "Every formulation is peer-reviewed and lab-tested. No marketing fluff — just data." },
  { icon: "🌾", title: "Real Ingredients", desc: "We source from farmers we've visited. Clean ingredients, full traceability." },
  { icon: "❤️", title: "Made for Real Lives", desc: "For gym-goers, working parents, diabetics — flour that fits how modern India actually lives." },
  { icon: "🏭", title: "Transparent Manufacturing", desc: "FSSAI-certified facility. Batch-level lab reports shared on our website." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 px-6 lg:px-12 bg-[var(--charcoal)] relative overflow-hidden">
        <div className="absolute inset-0 bg-grain" />
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[var(--earth)]/10 blur-3xl" />
        <div className="relative max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-body text-xs tracking-[0.3em] uppercase text-[var(--earth-light)] font-semibold">
              Our Story
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white mt-4 mb-6 leading-tight">
              Baked with science.<br />
              <span className="italic text-[var(--earth-light)]">Rooted in tradition.</span>
            </h1>
            <p className="font-body text-lg text-gray-400 max-w-xl leading-relaxed">
              Aarogya Atta was born from a personal crisis and a deep frustration with the Indian nutrition industry.
              We asked: why should eating healthy mean eating less? Why can&apos;t the humble roti be a powerhouse of nutrition?
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding px-6 lg:px-12 bg-[var(--cream)]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--charcoal)]">
              How we got here.
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-[var(--parchment)]" />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="flex gap-8 pl-20 relative"
                >
                  <div className="absolute left-4 top-1 w-8 h-8 rounded-full bg-[var(--earth)] flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                  <div>
                    <span className="font-body text-xs font-semibold tracking-widest text-[var(--earth)] uppercase">{item.year}</span>
                    <h3 className="font-display text-2xl font-bold text-[var(--charcoal)] mt-1 mb-2">{item.title}</h3>
                    <p className="font-body text-sm text-[var(--stone)] leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding px-6 lg:px-12 bg-[var(--warm-white)]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--charcoal)]">
              Our values.
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl p-8 border border-[var(--parchment)]"
              >
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-display text-xl font-bold text-[var(--charcoal)] mb-2">{v.title}</h3>
                <p className="font-body text-sm text-[var(--stone)] leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WhatsAppCTA />
    </>
  );
}
