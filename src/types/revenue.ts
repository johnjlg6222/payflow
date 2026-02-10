export interface MonthlyRevenue {
  month: string;
  revenue: number;
  stripe: number;
  paypal: number;
  square: number;
}

export interface KPI {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  change: number;
  changeLabel: string;
  format: "currency" | "number" | "percent";
}
