"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ProjectSpecs } from "@/lib/project-specs";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Buttons";

export function HeroSection() {
  const { businessName, tagline, phone } = ProjectSpecs.content;
  const phoneHref = `tel:${phone.replace(/\s+/g, "")}`;

  return (
    <section className="grid gap-10 md:grid-cols-2 md:items-center">
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="inline-flex rounded-full bg-secondary/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            Doğadan Gelen Geleneksel Çözümler
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
            {businessName}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
            İzmit&apos;te geleneksel aktar kültürünü modern hijyen ve kalite
            standartlarıyla buluşturuyoruz. Taze çekilmiş baharatlar, kişiye
            özel bitkisel karışımlar ve soğuk sıkım doğal yağlarla
            ihtiyacınıza uygun çözümler sunuyoruz.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap items-center gap-3"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <PrimaryButton href={phoneHref}>Hemen Ara</PrimaryButton>
          <SecondaryButton href="/urunler-hizmetler">Ürün &amp; Hizmetler</SecondaryButton>
        </motion.div>

        <div className="text-xs text-slate-600">
          <p>{ProjectSpecs.content.address}</p>
          <p>Hafta içi: {ProjectSpecs.content.workingHours.monFri}</p>
        </div>
      </div>

      <motion.div
        className="relative h-60 overflow-hidden rounded-3xl shadow-xl sm:h-72"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <Image
          src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800&q=80"
          alt="Baharat ve bitkisel ürünler rafları"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/85 via-primary/70 to-accent/80" />
        <div className="relative z-10 flex h-full flex-col justify-between p-6 text-secondary">
          <div>
            <p className="text-xs uppercase tracking-[0.18em]">
              Bitkisel Karışımlar &amp; Baharatlar
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-secondary/90">
              Her karışım, danışmanlık sonrasında sizin ihtiyacınıza özel
              hazırlanır. Doğal, taze ve güvenilir.
            </p>
          </div>
          <div className="flex items-end justify-between text-xs">
            <div>
              <p className="font-semibold">{businessName}</p>
              <p className="mt-1 text-secondary/80">
                Taze çekilen baharatlar, soğuk sıkım yağlar, özenle seçilmiş
                bitkiler.
              </p>
            </div>
            <div className="rounded-full bg-secondary/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide">
              Aynı Gün Teslimat
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

