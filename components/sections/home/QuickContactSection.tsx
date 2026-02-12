import { ProjectSpecs } from "@/lib/project-specs";
import { PrimaryButton } from "@/components/ui/Buttons";

export function QuickContactSection() {
  const { phone } = ProjectSpecs.content;
  const phoneHref = `tel:${phone.replace(/\s+/g, "")}`;

  return (
    <section className="mt-14 rounded-3xl border border-primary/20 bg-primary/5 p-6 sm:flex sm:items-center sm:justify-between sm:p-8">
      <div className="max-w-md space-y-2 text-sm">
        <h2 className="text-base font-semibold text-primary">
          Bitkisel karışım danışmanlığı için randevu alın
        </h2>
        <p className="text-slate-700">
          İhtiyacınızı kısaca anlatarak sizin için en uygun bitkisel karışım
          ve kullanım önerileri hakkında bilgi alabilirsiniz.
        </p>
      </div>
      <div className="mt-4 sm:mt-0">
        <PrimaryButton href={phoneHref}>Telefonla Randevu Al</PrimaryButton>
      </div>
    </section>
  );
}

