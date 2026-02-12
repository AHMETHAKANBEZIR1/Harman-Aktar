import { ProjectSpecs } from "@/lib/project-specs";
import { FeatureCard } from "@/components/ui/FeatureCard";

export function FeaturesStrip() {
  return (
    <section className="mt-10">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ProjectSpecs.features.map((feature) => (
          <FeatureCard
            key={feature}
            title={feature}
            description={
              feature === "Taze Çekilmiş Baharatlar"
                ? "Siparişiniz öncesinde taze çekilen baharatlarla maksimum aroma ve etki."
                : feature === "Kişiye Özel Bitkisel Karışımlar"
                ? "İhtiyacınızı dinleyerek size özel bitkisel karışımlar hazırlıyoruz."
                : feature === "Soğuk Sıkım Doğal Yağlar"
                ? "Yüksek kalite soğuk sıkım yağlarla doğallığı koruyoruz."
                : "İzmit içinde aynı gün mağazadan teslim alma imkanı."
            }
          />
        ))}
      </div>
    </section>
  );
}

