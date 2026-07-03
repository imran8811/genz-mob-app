// Mirrors the genz-web-apis JSON resources (see genz-web catalog.model.ts).

// ===== Catalog =====
export interface SiteInfo {
  restaurant: {
    name: string;
    tagline: string;
    address: string;
    phone: string;
    whatsapp: string;
    timing: string;
    features: string[];
  };
  currency: { code: string; symbol: string };
  delivery_fee: number;
}

export interface Variant {
  id: number;
  label: string | null;
  price: number;
}

export interface MenuItem {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  is_special: boolean;
  is_signature: boolean;
  is_available: boolean;
  category_slug?: string;
  price_from: number | null;
  variants: Variant[];
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  type: 'single' | 'sized';
  sizes: string[] | null;
  image_url: string | null;
  items: MenuItem[];
}

export interface DealOption {
  id: number;
  name: string;
  slug: string;
}

export interface Deal {
  id: number;
  name: string;
  slug: string;
  group: string | null;
  description: string | null;
  price: number;
  tag: string | null;
  image_url: string | null;
  requires_selection: boolean;
  selection_size: string | null;
  selection_count: number;
  extras: string[];
  options: DealOption[];
}

// ===== Cart =====
export interface CartLine {
  key: string; // unique signature for merging
  kind: 'item' | 'deal';
  refId: number; // variant id (item) or deal id (deal)
  name: string;
  variantLabel: string | null;
  image: string | null;
  unitPrice: number;
  quantity: number;
  selections?: string[]; // chosen names for deals
}

// ===== Auth =====
export interface User {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: string;
}

// ===== Checkout / Orders =====
export interface DeliveryDetails {
  recipient_name: string;
  phone: string;
  address_line_1: string;
  area: string;
  city: string;
  landmark: string;
  notes: string;
}

export type PaymentMethod = 'cod' | 'online';

export interface ApiOrderItem {
  id?: number;
  name: string;
  variant_label: string | null;
  selections: string[] | null;
  quantity: number;
  unit_price: number;
  line_total: number;
}

export interface ApiOrder {
  id?: number;
  order_number: string;
  status?: string;
  payment_method: PaymentMethod;
  payment_status?: string;
  subtotal: number;
  delivery_fee: number;
  total_amount: number;
  placed_at: string | null;
  notes?: string | null;
  shipping: {
    name: string;
    phone: string;
    address_line_1: string;
    area: string | null;
    city: string;
    landmark: string | null;
  };
  items: ApiOrderItem[];
}
