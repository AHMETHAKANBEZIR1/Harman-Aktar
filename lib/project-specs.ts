export const ProjectSpecs = {
  stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  designLanguage: {
    theme: "Modern-Botanic",
    colors: {
      primary: "#1B4332",
      secondary: "#D8E2DC",
      accent: "#B07D62",
      background: "#FCF9F2",
    },
  },
  content: {
    businessName: "Harman - Baharat & Yöresel Ürünler",
    tagline: "Doğadan Gelen Geleneksel Çözümler",
    address: "Kadıköy, Bağdat Cd. No:105, 41050 İzmit/Kocaeli",
    phone: "+905437678124",
    workingHours: {
      monFri: "09:00 - 20:00",
      sat: "10:00 - 19:00",
      sun: "Kapalı (Randevu ile)",
    },
  },
  features: [
    "Taze Çekilmiş Baharatlar",
    "Kişiye Özel Bitkisel Karışımlar",
    "Soğuk Sıkım Doğal Yağlar",
    "Aynı Gün Mağaza Teslimat",
  ],
} as const;

