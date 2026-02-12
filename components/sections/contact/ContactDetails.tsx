import { ProjectSpecs } from "@/lib/project-specs";
import { InfoCard } from "@/components/ui/InfoCard";

export function ContactDetails() {
  const { businessName, address, phone, workingHours } = ProjectSpecs.content;
  const phoneHref = `tel:${phone.replace(/\s+/g, "")}`;

  return (
    <section className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
          İletişim &amp; Ulaşım
        </h1>
        <p className="text-sm text-slate-700 sm:text-base">
          Bize ulaşın, sorularınızı sorun veya randevu alın
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <InfoCard title="Mağaza Bilgileri">
          <p className="font-medium">{businessName}</p>
          <p className="mt-2">{address}</p>
          <a
            href={phoneHref}
            className="mt-2 inline-block text-primary underline hover:text-primary/80"
          >
            {phone}
          </a>
        </InfoCard>

        <InfoCard title="Çalışma Saatleri">
          <div className="space-y-1.5">
            <div className="flex justify-between">
              <span className="font-medium">Hafta içi:</span>
              <span>{workingHours.monFri}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Cumartesi:</span>
              <span>{workingHours.sat}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Pazar:</span>
              <span>{workingHours.sun}</span>
            </div>
          </div>
        </InfoCard>
      </div>
    </section>
  );
}
