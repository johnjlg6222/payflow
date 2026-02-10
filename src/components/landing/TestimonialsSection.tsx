"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { StaggerContainer } from "@/components/shared/StaggerContainer";
import { TestimonialCard } from "@/components/landing/TestimonialCard";
import { MetricsCounter } from "@/components/landing/MetricsCounter";
import { testimonials, metrics } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section id="temoignages" className="relative bg-[#f8fafc] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Ils nous font confiance
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Decouvrez comment PayFlow aide des milliers d&apos;entreprises a optimiser leurs paiements.
          </p>
        </ScrollReveal>

        {/* Testimonial cards */}
        <StaggerContainer className="mb-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.name}
              name={testimonial.name}
              role={testimonial.role}
              content={testimonial.content}
              avatar={testimonial.avatar}
            />
          ))}
        </StaggerContainer>

        {/* Metrics counters */}
        <StaggerContainer className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {metrics.map((metric) => (
            <MetricsCounter
              key={metric.label}
              label={metric.label}
              value={metric.value}
              suffix={metric.suffix}
            />
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
