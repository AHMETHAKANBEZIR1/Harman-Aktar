import Image from "next/image";

const galleryItems = [
  {
    title: "Baharat Rafları",
    description: "Taze çekilmiş ve cam kavanozlarda saklanan aromatik baharatlar.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80",
  },
  {
    title: "Bitkisel Karışımlar",
    description: "İhtiyaca göre hazırlanan, özenle harmanlanmış bitkisel karışımlar.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
  },
  {
    title: "Soğuk Sıkım Yağlar",
    description: "Cam şişelerde, ışıktan korunarak saklanan doğal yağlar.",
    image: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600&q=80",
  },
];

export function GallerySection() {
  return (
    <section className="mt-14">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
        Mağazadan Kareler
      </h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {galleryItems.map((item) => (
          <div
            key={item.title}
            className="group overflow-hidden rounded-2xl border border-secondary/70 bg-secondary/40 transition-shadow duration-300 hover:shadow-lg"
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <div className="space-y-1.5 p-3 text-xs">
              <p className="font-semibold text-primary">{item.title}</p>
              <p className="text-slate-700">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

