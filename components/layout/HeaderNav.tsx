import Link from "next/link";
import { ProjectSpecs } from "@/lib/project-specs";

const navItems = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/urunler-hizmetler", label: "Ürünler & Hizmetler" },
  { href: "/iletisim", label: "İletişim" },
];

export function HeaderNav() {
  const phoneHref = `tel:${ProjectSpecs.content.phone.replace(/\s+/g, "")}`;

  return (
    <header className="sticky top-0 z-30 border-b border-secondary/60 bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-secondary">
            {ProjectSpecs.content.businessName.split(" ")[0]}
          </span>
          <span className="text-sm font-medium text-primary sm:text-base">
            {ProjectSpecs.content.businessName}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-800 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={phoneHref}
            className="rounded-full bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-wide text-secondary shadow-sm transition hover:bg-primary/90"
          >
            Hemen Ara
          </a>
        </div>
      </div>
    </header>
  );
}

