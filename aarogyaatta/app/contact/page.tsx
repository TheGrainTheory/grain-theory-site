"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const contacts = [
    { icon: Mail, label: "Email", value: "hello@aarogyaatta.in", href: "mailto:hello@aarogyaatta.in" },
    { icon: Phone, label: "WhatsApp", value: "+91 99999 99999", href: "https://wa.me/919999999999" },
    { icon: MapPin, label: "Office", value: "Mumbai, Maharashtra, India", href: "#" },
    { icon: Clock, label: "Hours", value: "Mon–Sat, 9am–7pm IST", href: "#" },
  ];

  return (
    <>
      <section className="pt-32 pb-20 px-6 lg:px-12 bg-[var(--warm-white)]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-14"
          >
            <span className="font-body text-xs tracking-[0.3em] uppercase text-[var(--earth)] font-semibold">
              Contact
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-[var(--charcoal)] mt-4 leading-tight">
              Let&apos;s talk.<br />
              <span className="italic text-[var(--earth)]">We&apos;re real people.</span>
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <p className="font-body text-lg text-[var(--stone)] leading-relaxed mb-10">
                Whether you have a nutrition question, need help with an order, or want to bulk-purchase for your gym or clinic — we&apos;d love to hear from you.
              </p>

              <div className="space-y-6">
                {contacts.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-5 group"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[var(--parchment)] flex items-center justify-center group-hover:bg-[var(--earth)] transition-colors">
                      <c.icon className="w-5 h-5 text-[var(--earth)] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="font-body text-xs text-[var(--stone)] tracking-widest uppercase">{c.label}</p>
                      <p className="font-body font-semibold text-[var(--charcoal)]">{c.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-12 p-6 bg-[#25D366]/10 rounded-3xl border border-[#25D366]/20">
                <p className="font-body font-semibold text-[var(--charcoal)] mb-2">Fastest response: WhatsApp</p>
                <p className="font-body text-sm text-[var(--stone)] mb-4">
                  Most queries are answered within 30 minutes during business hours.
                </p>
                <a
                  href="https://wa.me/919999999999?text=Hi!%20I%20have%20a%20question%20about%20Aarogya%20Atta."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] text-white font-body font-semibold px-5 py-3 rounded-xl hover:opacity-90 transition-opacity"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>
            </motion.div>

            {/* Contact form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <div className="bg-white rounded-3xl p-8 border border-[var(--parchment)] shadow-lg">
                <h2 className="font-display text-2xl font-bold text-[var(--charcoal)] mb-8">Send a message</h2>

                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-16 gap-4">
                    <div className="text-5xl">✅</div>
                    <h3 className="font-display text-2xl font-bold text-[var(--charcoal)]">Message sent!</h3>
                    <p className="font-body text-sm text-[var(--stone)] text-center">
                      We&apos;ll get back to you within 24 hours. Or WhatsApp us for a faster reply.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="font-body text-xs font-semibold tracking-wider text-[var(--stone)] uppercase mb-1.5 block">Name</label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full border border-[var(--parchment)] rounded-xl px-4 py-3 font-body text-sm text-[var(--charcoal)] bg-[var(--cream)] focus:outline-none focus:border-[var(--earth)] transition-colors"
                          placeholder="Rahul Sharma"
                        />
                      </div>
                      <div>
                        <label className="font-body text-xs font-semibold tracking-wider text-[var(--stone)] uppercase mb-1.5 block">Phone</label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full border border-[var(--parchment)] rounded-xl px-4 py-3 font-body text-sm text-[var(--charcoal)] bg-[var(--cream)] focus:outline-none focus:border-[var(--earth)] transition-colors"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="font-body text-xs font-semibold tracking-wider text-[var(--stone)] uppercase mb-1.5 block">Email</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full border border-[var(--parchment)] rounded-xl px-4 py-3 font-body text-sm text-[var(--charcoal)] bg-[var(--cream)] focus:outline-none focus:border-[var(--earth)] transition-colors"
                        placeholder="rahul@example.com"
                      />
                    </div>
                    <div>
                      <label className="font-body text-xs font-semibold tracking-wider text-[var(--stone)] uppercase mb-1.5 block">Subject</label>
                      <select
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="w-full border border-[var(--parchment)] rounded-xl px-4 py-3 font-body text-sm text-[var(--charcoal)] bg-[var(--cream)] focus:outline-none focus:border-[var(--earth)] transition-colors"
                      >
                        <option value="">Select a topic</option>
                        <option>Order query</option>
                        <option>Product question</option>
                        <option>Bulk / B2B order</option>
                        <option>Subscription</option>
                        <option>Feedback</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="font-body text-xs font-semibold tracking-wider text-[var(--stone)] uppercase mb-1.5 block">Message</label>
                      <textarea
                        required
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full border border-[var(--parchment)] rounded-xl px-4 py-3 font-body text-sm text-[var(--charcoal)] bg-[var(--cream)] focus:outline-none focus:border-[var(--earth)] transition-colors resize-none"
                        placeholder="Tell us how we can help..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-[var(--forest)] text-white font-body font-semibold py-4 rounded-2xl hover:bg-[var(--forest-light)] transition-colors"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
