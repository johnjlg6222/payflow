import { PricingPlan } from "@/types/pricing";

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    description: "Ideal pour les freelances et les petites equipes.",
    monthlyPrice: 29,
    yearlyPrice: 279,
    features: [
      "1 000 transactions/mois",
      "Dashboard basique",
      "2 sources de paiement",
      "Rapports mensuels",
      "Support email",
    ],
    cta: "Commencer gratuitement",
  },
  {
    name: "Growth",
    description: "Pour les PME en pleine croissance.",
    monthlyPrice: 79,
    yearlyPrice: 759,
    features: [
      "10 000 transactions/mois",
      "Dashboard avance",
      "Sources illimitees",
      "Rapports en temps reel",
      "Alertes intelligentes",
      "Support prioritaire",
      "API access",
    ],
    highlighted: true,
    cta: "Essai gratuit 14 jours",
  },
  {
    name: "Scale",
    description: "Pour les startups et les grandes entreprises.",
    monthlyPrice: 199,
    yearlyPrice: 1909,
    features: [
      "Transactions illimitees",
      "Dashboard personnalisable",
      "Sources illimitees",
      "Rapports avances + PDF",
      "Alertes + webhooks",
      "Support dedie 24/7",
      "API avancee",
      "SSO & audit logs",
    ],
    cta: "Contacter l'equipe",
  },
];
