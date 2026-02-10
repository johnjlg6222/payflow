import { PaymentSource } from "./transaction";

export interface Client {
  id: string;
  name: string;
  contact: string;
  email: string;
  sector: string;
  totalRevenue: number;
  totalTransactions: number;
  lastActivity: string;
  mainSource: PaymentSource;
  status: "active" | "inactive";
}
