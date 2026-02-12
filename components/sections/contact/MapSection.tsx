import { ProjectSpecs } from "@/lib/project-specs";

export function MapSection() {
  const { address } = ProjectSpecs.content;
  const encodedAddress = encodeURIComponent(address);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
  // Google Maps embed URL (API key gerektirmez, direkt embed)
  const embedUrl = `https://www.google.com/maps?q=${encodedAddress}&output=embed`;

  return (
    <section className="mt-10 space-y-4">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
        Harita ve Ulaşım
      </h2>
      <div className="space-y-3 text-sm text-slate-700">
        <p>
          Mağazamız Kadıköy, Bağdat Caddesi üzerinde yer almaktadır. Toplu
          taşıma ile ulaşım kolaydır. Ayrıca yakın çevrede otopark imkanı
          mevcuttur.
        </p>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-xl border border-primary/30 bg-primary/5 px-4 py-3 text-sm font-medium text-primary transition hover:bg-primary/10"
        >
          Google Maps&apos;te Aç →
        </a>
      </div>
      <div className="relative h-96 overflow-hidden rounded-2xl border border-secondary/70 bg-secondary/40 shadow-sm">
        <iframe
          src={embedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full"
          title="Harman - Baharat & Yöresel Ürünler Konum Haritası"
        />
      </div>
    </section>
  );
}
