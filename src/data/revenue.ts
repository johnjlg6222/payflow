import { MonthlyRevenue } from "@/types/revenue";

export const monthlyRevenue: MonthlyRevenue[] = [
  { month: "Jan", revenue: 95200, stripe: 47600, paypal: 28560, square: 19040 },
  { month: "Fev", revenue: 98400, stripe: 49200, paypal: 29520, square: 19680 },
  { month: "Mar", revenue: 102800, stripe: 51400, paypal: 30840, square: 20560 },
  { month: "Avr", revenue: 105300, stripe: 52650, paypal: 31590, square: 21060 },
  { month: "Mai", revenue: 110500, stripe: 55250, paypal: 33150, square: 22100 },
  { month: "Jun", revenue: 108200, stripe: 54100, paypal: 32460, square: 21640 },
  { month: "Jul", revenue: 112700, stripe: 56350, paypal: 33810, square: 22540 },
  { month: "Aou", revenue: 104300, stripe: 52150, paypal: 31290, square: 20860 },
  { month: "Sep", revenue: 115600, stripe: 57800, paypal: 34680, square: 23120 },
  { month: "Oct", revenue: 120400, stripe: 60200, paypal: 36120, square: 24080 },
  { month: "Nov", revenue: 124800, stripe: 62400, paypal: 37440, square: 24960 },
  { month: "Dec", revenue: 127450, stripe: 63725, paypal: 38235, square: 25490 },
];

export const revenueBySource = [
  { name: "Stripe", value: 50, color: "#6C5CE7" },
  { name: "PayPal", value: 30, color: "#a78bfa" },
  { name: "Square", value: 20, color: "#c4b5fd" },
];
