import { KPI } from "@/types/revenue";

export const kpis: KPI[] = [
  {
    label: "MRR",
    value: 127450,
    change: 12.5,
    changeLabel: "vs mois dernier",
    format: "currency",
  },
  {
    label: "ARR",
    value: 1529400,
    change: 18.2,
    changeLabel: "vs annee precedente",
    format: "currency",
  },
  {
    label: "Clients actifs",
    value: 2847,
    change: 8.3,
    changeLabel: "vs mois dernier",
    format: "number",
  },
  {
    label: "Churn Rate",
    value: 2.4,
    suffix: "%",
    change: -0.8,
    changeLabel: "vs mois dernier",
    format: "percent",
  },
];
