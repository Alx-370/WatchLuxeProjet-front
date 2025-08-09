
export type Product = {
  id: number;
  name: string;
  description?: string;
  price: number;
  stock: number;
};

export type CartItem = {
  productId: number;
  name: string;
  price: number;
  quantity: number;
};

export type CheckoutRequest = {
  email: string;
  items: { productId: number; quantity: number }[];
  name?: string;
};

export type OrderItem = {
  productId: number;
  name: string | null;
  unitPrice: number;
  quantity: number;
};

export type Order = {
  id: number;
  total: number;
  createdAt: string;
  items: OrderItem[];
};
