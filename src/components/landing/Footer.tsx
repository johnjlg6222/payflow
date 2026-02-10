"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Logo } from "@/components/shared/Logo";
import { SecurityBadges } from "@/components/landing/SecurityBadges";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const footerLinks = {
  Produit: [
    { label: "Fonctionnalites", href: "#fonctionnalites" },
    { label: "Tarifs", href: "#tarifs" },
    { label: "Integrations", href: "#" },
    { label: "Dashboard", href: "/dashboard" },
  ],
  Ressources: [
    { label: "Documentation", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Changelog", href: "#" },
  ],
  Legal: [
    { label: "Conditions d'utilisation", href: "#" },
    { label: "Politique de confidentialite", href: "#" },
    { label: "Mentions legales", href: "#" },
    { label: "RGPD", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="relative bg-slate-900 pt-20 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5"
        >
          {/* Brand column */}
          <motion.div variants={fadeInUp} className="lg:col-span-2">
            <Logo variant="dark" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              La plateforme d&apos;analytique de paiements pour les entreprises modernes.
              Centralisez, analysez et optimisez vos flux financiers.
            </p>
          </motion.div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <motion.div key={category} variants={fadeInUp}>
              <h4 className="mb-4 text-sm font-semibold text-white">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="my-12 h-px bg-slate-800" />

        {/* Security badges */}
        <SecurityBadges />

        {/* Copyright */}
        <div className="mt-8 text-center text-sm text-slate-500">
          &copy; {new Date().getFullYear()} PayFlow. Tous droits reserves.
        </div>
      </div>
    </footer>
  );
}
