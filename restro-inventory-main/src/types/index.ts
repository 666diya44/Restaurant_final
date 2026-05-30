export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  created_at: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  type: string;
  description: string;
  capacity: number;
  created_at: string;
}

export interface Supplier {
  id: string;
  name: string;
  contact_name: string;
  email: string;
  phone: string;
  reliability: string;
  lead_time_days: number;
  specialty: string;
  notes: string;
  created_at: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category_id: string;
  location_id: string;
  supplier_id: string;
  stock_quantity: number;
  reorder_level: number;
  unit_cost: number;
  unit: string;
  image_url: string;
  description: string;
  key_ingredients: string;
  item_type: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  categories?: Category;
  locations?: Location;
  suppliers?: Supplier;
}

export interface ActivityLog {
  id: string;
  item_id: string | null;
  item_name: string;
  action_type: 'ordered' | 'used' | 'restocked' | 'adjusted';
  quantity: number;
  location: string;
  notes: string;
  created_at: string;
}

