export type TransactionStatus = "completed" | "pending" | "failed" | "refunded";
export type PaymentSource = "stripe" | "paypal" | "square" | "gocardless";

export interface Transaction {
  id: string;
  client: string;
  email: string;
  amount: number;
  status: TransactionStatus;
  source: PaymentSource;
  date: string;
  description: string;
}
