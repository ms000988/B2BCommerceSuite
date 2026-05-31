import { Product } from "./Product";

export interface OrderItem {
  id: number;
  productId: number;
  quantity: number;
  unitPrice: number;
  product?: Product;
}

export interface Order {
  id: number;
  createdAt: string;
  items: OrderItem[];
  total: number;
}
