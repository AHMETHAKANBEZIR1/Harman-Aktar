import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./globals.css";
import { LayoutShell } from "@/components/layout/LayoutShell";

export const metadata: Metadata = {
  title: "İzmit Şifa Aktarı | Doğadan Gelen Geleneksel Çözümler",
  description:
    "İzmit Şifa Aktarı: Taze çekilmiş baharatlar, kişiye özel bitkisel karışımlar, soğuk sıkım doğal yağlar ve aynı gün mağaza teslimat.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}

