import Image from "next/image";

export function ExperienceSection() {
  return (
    <section className="mt-14 space-y-6">
      <h2 className="text-lg font-semibold text-primary">
        Mağaza Deneyimi
      </h2>
      <div className="grid gap-6 md:grid-cols-2 md:items-start">
        <div className="space-y-3 text-sm leading-relaxed text-slate-700">
          <p>
            Mağazamıza adım attığınızda, cam kavanozlarda saklanan taze baharatların
            aroması ve raflarda sıralanmış bitkisel karışımların düzeniyle
            karşılaşırsınız. Her ürün, etiketinde kullanım alanı ve önerilen
            kullanım şekliyle birlikte sunulur.
          </p>
          <p>
            Bitkisel karışım danışmanlığı için mağazamıza geldiğinizde, öncelikle
            ihtiyacınızı dinliyoruz. Ardından size uygun bitkileri seçerek,
            karışımı hazırlıyoruz. Bu süreçte, kullanım şekli, saklama koşulları
            ve olası yan etkiler hakkında bilgi veriyoruz.
          </p>
          <p>
            Soğuk sıkım yağlarımız, cam şişelerde ve ışıktan korunarak saklanır.
            Baharatlarımız ise siparişiniz öncesinde taze çekilerek, aromasını
            koruyacak şekilde paketlenir.
          </p>
        </div>
        <div className="relative h-64 overflow-hidden rounded-2xl border border-secondary/70 bg-secondary/40 md:h-full">
          <Image
            src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800&q=80"
            alt="Aktar mağazası iç mekan görünümü"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
