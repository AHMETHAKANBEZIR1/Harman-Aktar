import { FeatureCard } from "@/components/ui/FeatureCard";

const values = [
  {
    title: "Geleneksel Bilgi",
    description:
      "Nesillerden gelen aktar bilgisini modern yaklaşımla birleştiriyoruz.",
  },
  {
    title: "Doğallık ve Şeffaflık",
    description:
      "Ürünlerimizin kaynağı, işleme yöntemi ve kullanım alanları hakkında şeffafız.",
  },
  {
    title: "Kişiye Özel Yaklaşım",
    description:
      "Her müşterimizin ihtiyacını dinleyerek, ona özel karışımlar hazırlıyoruz.",
  },
  {
    title: "Yerel Üretici Desteği",
    description:
      "Mümkün olduğunca yerel ve güvenilir üreticilerden temin ediyoruz.",
  },
];

export function ValuesGrid() {
  return (
    <section className="mt-10">
      <h2 className="mb-5 text-sm font-semibold uppercase tracking-wide text-primary">
        Değerlerimiz
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {values.map((value) => (
          <FeatureCard
            key={value.title}
            title={value.title}
            description={value.description}
          />
        ))}
      </div>
    </section>
  );
}
