"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { InfiniteCarousel } from "@/components/landing/InfiniteCarousel";

export function IntegrationsSection() {
  return (
    <section className="relative overflow-hidden bg-[#f8fafc] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Connectez vos outils de paiement
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Importez vos donnees en quelques clics. PayFlow se connecte aux principales
            plateformes de paiement du marche.
          </p>
        </ScrollReveal>

        <InfiniteCarousel />
      </div>
    </section>
  );
}
