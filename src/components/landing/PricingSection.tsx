"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { StaggerContainer } from "@/components/shared/StaggerContainer";
import { PricingToggle } from "@/components/landing/PricingToggle";
import { PricingCard } from "@/components/landing/PricingCard";
import { pricingPlans } from "@/data/pricing";

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="tarifs" className="relative bg-[#f8fafc] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-8 text-center">
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Un tarif simple et transparent
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Choisissez le plan qui correspond a votre activite. Changez a tout moment.
          </p>
        </ScrollReveal>

        <div className="mb-12 flex justify-center">
          <PricingToggle isYearly={isYearly} onToggle={setIsYearly} />
        </div>

        <StaggerContainer className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} isYearly={isYearly} />
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
