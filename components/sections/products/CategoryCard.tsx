import Image from "next/image";

interface CategoryCardProps {
  title: string;
  description: string;
  details?: string[];
  image?: string;
}

export function CategoryCard({ title, description, details, image }: CategoryCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-secondary/70 bg-secondary/30 shadow-sm">
      {image && (
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 100vw"
          />
        </div>
      )}
      <div className="space-y-3 p-5">
        <h3 className="text-base font-semibold text-primary">{title}</h3>
        <p className="text-sm leading-relaxed text-slate-700">{description}</p>
        {details && details.length > 0 && (
          <ul className="space-y-1.5 text-xs text-slate-600">
            {details.map((detail, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 rounded-full bg-accent" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
