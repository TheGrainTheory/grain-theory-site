import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartProvider from "@/components/ui/CartProvider";

export const metadata: Metadata = {
  title: "Aarogya Atta | Premium Functional Flour for Modern India",
  description:
    "High-protein atta, multigrain flour & functional flours for gym-goers, health-conscious families and diabetic-conscious consumers. Baked with science, rooted in tradition.",
  keywords:
    "high protein atta, multigrain atta, functional flour, diabetic flour, healthy atta india, gym atta, premium flour",
  openGraph: {
    title: "Aarogya Atta | Premium Functional Flour",
    description: "Baked with science. Rooted in tradition.",
    type: "website",
    locale: "en_IN",
    siteName: "Aarogya Atta",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aarogya Atta | Premium Functional Flour",
    description: "Baked with science. Rooted in tradition.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500;1,700&family=DM+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[var(--cream)] text-[var(--charcoal)]">
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
