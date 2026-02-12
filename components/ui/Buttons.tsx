import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export function PrimaryButton({ children, href, onClick, className = "" }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-secondary shadow-sm transition hover:bg-primary/90";

  if (href) {
    return (
      <a href={href} className={`${base} ${className}`}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={`${base} ${className}`}>
      {children}
    </button>
  );
}

export function SecondaryButton({ children, href, onClick, className = "" }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full border border-primary/50 bg-secondary/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-primary shadow-sm transition hover:bg-secondary/70";

  if (href) {
    return (
      <a href={href} className={`${base} ${className}`}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={`${base} ${className}`}>
      {children}
    </button>
  );
}

