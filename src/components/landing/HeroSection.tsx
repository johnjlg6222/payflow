"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { AnimatedGradientBg } from "@/components/shared/AnimatedGradientBg";
import { ParticleField } from "@/components/shared/ParticleField";
import { Button } from "@/components/ui/button";
import { heroWordStagger, heroWord } from "@/lib/animations";

const title = "Maitrisez vos paiements, en un coup d'oeil";

export function HeroSection() {
  const words = title.split(" ");

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f8fafc] pt-16">
      <AnimatedGradientBg />
      <ParticleField />

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-1.5 text-sm font-medium text-violet-700"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-500" />
          </span>
          Nouveau : Rapports PDF automatises
        </motion.div>

        {/* Title - word by word stagger */}
        <motion.h1
          variants={heroWordStagger}
          initial="hidden"
          animate="visible"
          className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              variants={heroWord}
              className="mr-[0.25em] inline-block"
            >
              {word === "paiements," ? (
                <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                  {word}
                </span>
              ) : (
                word
              )}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-10 max-w-2xl text-lg text-slate-600 sm:text-xl"
        >
          Centralisez Stripe, PayPal et Square dans un seul dashboard. Analysez vos KPIs
          en temps reel et prenez des decisions basees sur vos donnees.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <Button
            asChild
            size="lg"
            className="group relative rounded-full px-8 text-base shadow-xl shadow-violet-500/25 transition-shadow hover:shadow-violet-500/40"
          >
            <Link href="/dashboard">
              Demarrer gratuitement
              <ArrowRight className="ml-1 size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full px-8 text-base"
          >
            <Link href="/dashboard">
              <Play className="mr-1 size-4" />
              Voir le dashboard
            </Link>
          </Button>
        </motion.div>

        {/* Floating stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid grid-cols-3 gap-8 sm:gap-12"
        >
          {[
            { value: "10K+", label: "Entreprises" },
            { value: "2M+", label: "Transactions" },
            { value: "99%", label: "Satisfaction" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-violet-600 sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-slate-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#f8fafc] to-transparent" />
    </section>
  );
}
