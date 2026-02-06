export interface Product {
  id: number;
  name: string;
  price: string;
  image_url: string | null;
  created_at: string;
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  unit_price: string;
  product?: Product;
}

export interface Order {
  id: number;
  customer_name: string;
  customer_address: string;
  total_amount: string;
  created_at: string;
  items?: OrderItem[];
}

export interface CreateOrderDTO {
  customerName: string;
  customerAddress: string;
  items: {
    productId: number;
    quantity: number;
  }[];
}
