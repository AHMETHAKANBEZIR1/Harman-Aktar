import type { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function SectionWrapper({ children, className = "", id }: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`py-10 sm:py-14 ${className}`}
    >
      {children}
    </section>
  );
}

