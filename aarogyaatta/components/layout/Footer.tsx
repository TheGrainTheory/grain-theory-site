"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--charcoal)] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <span className="font-display text-3xl font-bold text-white">Aarogya</span>
              <br />
              <span className="font-body text-xs tracking-[0.25em] text-[var(--earth-light)] uppercase">Atta</span>
            </div>
            <p className="font-body text-sm text-gray-400 leading-relaxed">
              Baked with science. Rooted in tradition. Premium functional flour for modern India.
            </p>
            <div className="mt-6 flex gap-4">
              {["Instagram", "Twitter", "YouTube"].map((s) => (
                <a key={s} href="#" className="font-body text-xs text-gray-500 hover:text-[var(--earth-light)] transition-colors">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-body font-semibold text-sm tracking-widest uppercase text-[var(--earth-light)] mb-5">Shop</h4>
            <ul className="space-y-3">
              {["High Protein Atta", "Multigrain Atta", "Diabetic Care Atta", "Keto Almond Flour"].map((p) => (
                <li key={p}>
                  <Link href="/products" className="font-body text-sm text-gray-400 hover:text-white transition-colors">
                    {p}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-body font-semibold text-sm tracking-widest uppercase text-[var(--earth-light)] mb-5">Company</h4>
            <ul className="space-y-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "Subscription Plans", href: "/plans" },
                { label: "Contact", href: "/contact" },
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="font-body text-sm text-gray-400 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body font-semibold text-sm tracking-widest uppercase text-[var(--earth-light)] mb-5">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="font-body text-sm text-gray-400 hover:text-[#25D366] transition-colors flex items-center gap-2">
                  <span>📱</span> WhatsApp Us
                </a>
              </li>
              <li>
                <a href="mailto:hello@aarogyaatta.in" className="font-body text-sm text-gray-400 hover:text-white transition-colors">
                  hello@aarogyaatta.in
                </a>
              </li>
              <li className="font-body text-sm text-gray-400">
                Mon–Sat, 9am–7pm IST
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-6">
              <p className="font-body text-xs text-gray-500 mb-3">Get nutrition tips & offers:</p>
              <form onSubmit={(e) => { e.preventDefault(); alert("Subscribed! Thank you."); }} className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  required
                  className="flex-1 bg-white/10 border border-white/10 rounded-xl px-3 py-2 font-body text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[var(--earth)] transition-colors"
                />
                <button
                  type="submit"
                  className="bg-[var(--earth)] text-white font-body text-sm px-4 py-2 rounded-xl hover:bg-[var(--earth-dark)] transition-colors"
                >
                  →
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-gray-600">
            © 2025 Aarogya Atta. All rights reserved. FSSAI Lic. No. 12345678901234
          </p>
          <div className="flex items-center gap-4">
            <span className="font-body text-xs text-gray-600">Payments secured by</span>
            <span className="font-body text-xs text-[var(--earth-light)] font-semibold">Razorpay</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
