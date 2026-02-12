import { ProjectSpecs } from "@/lib/project-specs";

export function FooterBasic() {
  const { businessName, address, phone, workingHours } = ProjectSpecs.content;

  return (
    <footer className="border-t border-secondary/60 bg-secondary/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 text-sm text-slate-700 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-semibold text-primary">{businessName}</p>
          <p className="mt-1 max-w-sm">{address}</p>
          <p className="mt-1">Tel: {phone}</p>
        </div>

        <div>
          <p className="font-semibold text-primary">Çalışma Saatleri</p>
          <p className="mt-1">Hafta içi: {workingHours.monFri}</p>
          <p>Cumartesi: {workingHours.sat}</p>
          <p>Pazar: {workingHours.sun}</p>
        </div>

        <div className="text-xs text-slate-500 sm:text-right">
          <p>© {new Date().getFullYear()} {businessName}.</p>
          <p>Doğadan gelen geleneksel çözümler.</p>
        </div>
      </div>
    </footer>
  );
}

