import type { ReactNode } from "react";

interface FeatureCardProps {
  title: string;
  description?: string;
  icon?: ReactNode;
}

export function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-secondary/60 bg-secondary/30 p-4 shadow-sm">
      <div className="flex items-center gap-3">
        {icon && (
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/90 text-secondary">
            {icon}
          </div>
        )}
        <h3 className="text-sm font-semibold text-primary">{title}</h3>
      </div>
      {description && (
        <p className="text-xs leading-relaxed text-slate-700">{description}</p>
      )}
    </div>
  );
}

