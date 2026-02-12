import { ProjectSpecs } from "@/lib/project-specs";

export function WorkingHoursTable() {
  const { workingHours } = ProjectSpecs.content;

  return (
    <section className="mt-10">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">
        Detaylı Çalışma Saatleri
      </h2>
      <div className="overflow-hidden rounded-xl border border-secondary/70 bg-secondary/30">
        <table className="w-full text-sm">
          <thead className="bg-primary/10">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-primary">
                Gün
              </th>
              <th className="px-4 py-3 text-right font-semibold text-primary">
                Saatler
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-secondary/50">
            <tr>
              <td className="px-4 py-3 font-medium text-slate-800">
                Pazartesi - Cuma
              </td>
              <td className="px-4 py-3 text-right text-slate-700">
                {workingHours.monFri}
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium text-slate-800">
                Cumartesi
              </td>
              <td className="px-4 py-3 text-right text-slate-700">
                {workingHours.sat}
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium text-slate-800">Pazar</td>
              <td className="px-4 py-3 text-right text-slate-700">
                {workingHours.sun}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
