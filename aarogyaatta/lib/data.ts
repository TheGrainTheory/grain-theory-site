export const products = [
  {
    id: "high-protein-atta",
    name: "High Protein Atta",
    tagline: "Built for the grind",
    description:
      "30g protein per 100g. Crafted from hard wheat and pea protein isolate. Perfect for athletes, gym-goers, and anyone serious about their gains.",
    price: 349,
    mrp: 449,
    weight: "1 kg",
    badge: "Bestseller",
    badgeColor: "forest",
    protein: 30,
    fiber: 8,
    carbs: 52,
    calories: 340,
    features: ["30g Protein / 100g", "Low GI", "No Maida", "Lab Tested"],
    color: "#2D4A3E",
    emoji: "💪",
    category: "protein",
  },
  {
    id: "multigrain-atta",
    name: "Multigrain Atta",
    tagline: "Seven grains. One roti.",
    description:
      "A perfect blend of wheat, oats, bajra, jowar, ragi, soya, and flaxseed. Nourishing for the whole family — from kids to grandparents.",
    price: 299,
    mrp: 399,
    weight: "1 kg",
    badge: "Family Pick",
    badgeColor: "gold",
    protein: 14,
    fiber: 12,
    carbs: 60,
    calories: 320,
    features: ["7 Grains", "High Fiber", "Rich in Iron", "No Preservatives"],
    color: "#C4956A",
    emoji: "🌾",
    category: "multigrain",
  },
  {
    id: "diabetic-care-atta",
    name: "Diabetic Care Atta",
    tagline: "Guilt-free rotis, every day.",
    description:
      "Low glycemic index flour with added fenugreek and bitter gourd extract. Clinically formulated for blood sugar management without sacrificing taste.",
    price: 399,
    mrp: 499,
    weight: "1 kg",
    badge: "Doctor Approved",
    badgeColor: "rust",
    protein: 18,
    fiber: 15,
    carbs: 45,
    calories: 290,
    features: ["Low GI (38)", "Fenugreek Enriched", "FSSAI Approved", "Diabetic Friendly"],
    color: "#B85C38",
    emoji: "🩺",
    category: "diabetic",
  },
  {
    id: "keto-almond-flour",
    name: "Keto Almond Flour",
    tagline: "Zero compromise on taste.",
    description:
      "100% blanched almond flour. Ultra-fine, gluten-free, and perfect for keto rotis, pancakes, and baked goods with only 6g net carbs per serving.",
    price: 599,
    mrp: 749,
    weight: "500 g",
    badge: "Keto Certified",
    badgeColor: "earth",
    protein: 22,
    fiber: 10,
    carbs: 10,
    calories: 580,
    features: ["Gluten Free", "6g Net Carbs", "Keto Certified", "Single Ingredient"],
    color: "#A67850",
    emoji: "🥜",
    category: "keto",
  },
];

export const testimonials = [
  {
    name: "Priya Sharma",
    role: "Fitness Coach, Mumbai",
    avatar: "PS",
    rating: 5,
    text: "Finally an atta that matches my macros. I make rotis with the high-protein atta every morning — they're soft, delicious, and my clients love the results.",
  },
  {
    name: "Rajesh Verma",
    role: "T2 Diabetic, Delhi",
    avatar: "RV",
    rating: 5,
    text: "My doctor suggested low-GI foods. Aarogya Atta's diabetic atta has kept my post-meal glucose under control. My HbA1c dropped 0.4 points in 3 months.",
  },
  {
    name: "Ananya Krishnan",
    role: "Mother of 2, Bengaluru",
    avatar: "AK",
    rating: 5,
    text: "My kids wouldn't eat multigrain before. Now they can't tell the difference — and I know they're getting all 7 grains. The rotis are genuinely softer than regular atta.",
  },
  {
    name: "Arjun Malhotra",
    role: "Marathon Runner, Pune",
    avatar: "AM",
    rating: 5,
    text: "I've tried every protein supplement on the market. Nothing beats getting whole food protein from your rotis. Game changer for endurance athletes.",
  },
];

export const faqs = [
  {
    question: "How is Aarogya Atta different from regular chakki atta?",
    answer:
      "Regular chakki atta typically has 10–12g protein and minimal fiber. Aarogya Atta uses precision-milled hard wheat varieties, fortified with plant proteins and whole grain blends — giving you 2–3x the protein and significantly more fiber per serving.",
  },
  {
    question: "Are these flours safe for the whole family, including children?",
    answer:
      "Absolutely. All our flours are FSSAI approved, tested in certified labs, and free from preservatives, artificial colours, and bleaching agents. The multigrain and protein variants are ideal for ages 4 and above.",
  },
  {
    question: "Do the rotis taste different from regular atta?",
    answer:
      "Most customers say they taste the same or better. The high-protein atta produces slightly denser, chewier rotis — preferred by gym-goers. The multigrain atta is actually softer than standard wheat flour.",
  },
  {
    question: "How should I store the flour?",
    answer:
      "Store in an airtight container in a cool, dry place. Best consumed within 60 days of opening. Refrigeration extends shelf life. All packs come with a resealable zip-lock.",
  },
  {
    question: "Do you offer subscriptions for regular orders?",
    answer:
      "Yes! Our subscription plans save you 15–25% and ensure you never run out. Choose monthly or bi-monthly deliveries with free shipping across India. Cancel anytime.",
  },
  {
    question: "Is there a cash-on-delivery option?",
    answer:
      "We currently offer prepaid orders via Razorpay (cards, UPI, net banking, wallets). COD is available in select pin codes. WhatsApp us to check availability for your area.",
  },
];

export const plans = [
  {
    id: "starter",
    name: "Starter",
    price: 299,
    period: "month",
    saves: "Save 10%",
    description: "Perfect for individuals starting their health journey",
    products: ["1 × High Protein Atta (1kg)"],
    features: ["Free shipping", "Priority support", "Monthly delivery", "Cancel anytime"],
    cta: "Start Starter",
    popular: false,
  },
  {
    id: "family",
    name: "Family",
    price: 799,
    period: "month",
    saves: "Save 18%",
    description: "Ideal for health-conscious families",
    products: [
      "2 × Multigrain Atta (1kg)",
      "1 × High Protein Atta (1kg)",
      "1 × Diabetic Care Atta (1kg)",
    ],
    features: ["Free express shipping", "Priority support", "Flexible delivery", "Cancel anytime", "Monthly nutrition report"],
    cta: "Start Family",
    popular: true,
  },
  {
    id: "performance",
    name: "Performance",
    price: 1199,
    period: "month",
    saves: "Save 25%",
    description: "For athletes, trainers & serious health optimisers",
    products: [
      "3 × High Protein Atta (1kg)",
      "1 × Keto Almond Flour (500g)",
      "1 × Multigrain Atta (1kg)",
    ],
    features: ["Free express shipping", "Dedicated nutritionist Q&A", "Bi-monthly delivery option", "Cancel anytime", "Lab report access", "Referral rewards"],
    cta: "Go Performance",
    popular: false,
  },
];
