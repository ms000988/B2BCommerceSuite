import { OrderItem } from "./OrderItem";

export interface Order {
  id: number;
  createdAt: string;
  items: OrderItem[];
  total: number;
}