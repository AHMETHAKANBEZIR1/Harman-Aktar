import Image from "next/image";
import { ProjectSpecs } from "@/lib/project-specs";
import { InfoCard } from "@/components/ui/InfoCard";

export function AboutPreviewSection() {
  const { address, workingHours } = ProjectSpecs.content;

  return (
    <section className="mt-14 grid gap-8 md:grid-cols-2 md:items-start">
      <div className="space-y-4">
        <div className="relative h-48 overflow-hidden rounded-2xl border border-secondary/70 bg-secondary/40">
          <Image
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
            alt="Geleneksel aktar kültürü"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-primary">
            İzmit&apos;te geleneksel aktar kültürü, modern dokunuşla
          </h2>
          <p className="text-sm leading-relaxed text-slate-700">
            Şifa niyetine kullanılan bitkiler, baharatlar ve yağların her biri,
            özenle seçilerek raflarımıza geliyor. Amacımız; geleneksel bilgiden
            beslenen ama güncel hijyen ve kalite standartlarından ödün vermeyen
            bir aktar deneyimi sunmak.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <InfoCard title="Mağaza Bilgileri">
          <p>{address}</p>
        </InfoCard>
        <InfoCard title="Çalışma Saatleri">
          <p>Hafta içi: {workingHours.monFri}</p>
          <p>Cumartesi: {workingHours.sat}</p>
          <p>Pazar: {workingHours.sun}</p>
        </InfoCard>
      </div>
    </section>
  );
}

