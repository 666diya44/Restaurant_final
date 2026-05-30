/**
 * API Client for the FastAPI backend.
 * Replaces mockApi and direct Supabase calls.
 * All requests go through the Vite dev proxy: /api/* → http://localhost:8000/*
 */

import type { InventoryItem, Category, Location, Supplier, ActivityLog } from '../types';

const BASE_URL = '/api';

// ─── Generic fetch helper ────────────────────────────────────────────────────

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`API ${res.status}: ${body || res.statusText}`);
  }
  // 204 No Content
  if (res.status === 204) return undefined as unknown as T;
  return res.json();
}

// ─── Backend response types (match api.json schemas) ─────────────────────────

interface BackendCategory {
  id: string;
  name: string;
  description?: string | null;
}

interface BackendSupplier {
  id: string;
  name: string;
  contact_name?: string | null;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
}

interface BackendItem {
  id: string;
  name: string;
  description?: string | null;
  sku: string;
  price: number;
  unit: string;
  category_id?: string | null;
  supplier_id?: string | null;
  quantity: number;
}

interface BackendItemDetail extends BackendItem {
  category?: BackendCategory | null;
  supplier?: BackendSupplier | null;
}

interface BackendTransaction {
  id: string;
  item_id: string;
  quantity: number;
  type: string; // IN, OUT, WASTE, ADJUSTMENT
  reason?: string | null;
  timestamp: string;
}

// ─── Adapters: Backend → Frontend types ──────────────────────────────────────

const CATEGORY_DEFAULTS: Record<string, { icon: string; color: string }> = {
  'Main Course': { icon: 'utensils', color: '#dc2626' },
  'Drinks': { icon: 'coffee', color: '#b45309' },
  'Ingredients': { icon: 'package', color: '#166534' },
  'Spices': { icon: 'flame', color: '#c2410c' },
  'Vegetables': { icon: 'leaf', color: '#15803d' },
};

function adaptCategory(bc: BackendCategory): Category {
  const defaults = CATEGORY_DEFAULTS[bc.name] || { icon: 'package', color: '#6b7280' };
  return {
    id: bc.id,
    name: bc.name,
    icon: defaults.icon,
    color: defaults.color,
    description: bc.description ?? '',
    created_at: new Date().toISOString(),
  };
}

function adaptSupplier(bs: BackendSupplier): Supplier {
  return {
    id: bs.id,
    name: bs.name,
    contact_name: bs.contact_name ?? '',
    email: bs.email ?? '',
    phone: bs.phone ?? '',
    reliability: 'Medium',
    lead_time_days: 2,
    specialty: '',
    notes: bs.address ?? '',
    created_at: new Date().toISOString(),
  };
}

function adaptItem(bi: BackendItem, categories: Category[], suppliers: Supplier[]): InventoryItem {
  const cat = categories.find(c => c.id === bi.category_id);
  const sup = suppliers.find(s => s.id === bi.supplier_id);
  return {
    id: bi.id,
    name: bi.name,
    sku: bi.sku,
    category_id: bi.category_id ?? '',
    location_id: '',
    supplier_id: bi.supplier_id ?? '',
    stock_quantity: bi.quantity,
    reorder_level: 0,
    unit_cost: bi.price,
    unit: bi.unit,
    image_url: '',
    description: bi.description ?? '',
    key_ingredients: '',
    item_type: 'item',
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    categories: cat,
    suppliers: sup,
  };
}

function adaptItemDetail(bid: BackendItemDetail): InventoryItem {
  const cat = bid.category ? adaptCategory(bid.category) : undefined;
  const sup = bid.supplier ? adaptSupplier(bid.supplier) : undefined;
  return {
    id: bid.id,
    name: bid.name,
    sku: bid.sku,
    category_id: bid.category_id ?? '',
    location_id: '',
    supplier_id: bid.supplier_id ?? '',
    stock_quantity: bid.quantity,
    reorder_level: 0,
    unit_cost: bid.price,
    unit: bid.unit,
    image_url: '',
    description: bid.description ?? '',
    key_ingredients: '',
    item_type: 'item',
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    categories: cat,
    suppliers: sup,
  };
}

const TX_TYPE_MAP: Record<string, ActivityLog['action_type']> = {
  'IN': 'restocked',
  'OUT': 'used',
  'WASTE': 'adjusted',
  'ADJUSTMENT': 'adjusted',
};

function adaptTransaction(bt: BackendTransaction, items: InventoryItem[]): ActivityLog {
  const item = items.find(i => i.id === bt.item_id);
  return {
    id: bt.id,
    item_id: bt.item_id,
    item_name: item?.name ?? 'Unknown Item',
    action_type: TX_TYPE_MAP[bt.type] ?? 'adjusted',
    quantity: Math.abs(bt.quantity),
    location: '',
    notes: bt.reason ?? '',
    created_at: bt.timestamp,
  };
}

// ─── Public API ──────────────────────────────────────────────────────────────

export const apiClient = {
  // ── Categories ──────────────────────────────────────────────────────────
  async getCategories(): Promise<Category[]> {
    const data = await request<BackendCategory[]>('/categories');
    return data.map(adaptCategory);
  },

  async createCategory(body: { name: string; description?: string }): Promise<Category> {
    const data = await request<BackendCategory>('/categories', {
      method: 'POST',
      body: JSON.stringify(body),
    });
    return adaptCategory(data);
  },

  async updateCategory(id: string, body: { name?: string; description?: string }): Promise<Category> {
    const data = await request<BackendCategory>(`/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(body),
    });
    return adaptCategory(data);
  },

  async deleteCategory(id: string): Promise<void> {
    await request<void>(`/categories/${id}`, { method: 'DELETE' });
  },

  // ── Suppliers ───────────────────────────────────────────────────────────
  async getSuppliers(): Promise<Supplier[]> {
    const data = await request<BackendSupplier[]>('/suppliers');
    return data.map(adaptSupplier);
  },

  async createSupplier(body: { name: string; contact_name?: string; email?: string; phone?: string; address?: string }): Promise<Supplier> {
    const data = await request<BackendSupplier>('/suppliers', {
      method: 'POST',
      body: JSON.stringify(body),
    });
    return adaptSupplier(data);
  },

  async updateSupplier(id: string, body: { name?: string; contact_name?: string; email?: string; phone?: string; address?: string }): Promise<Supplier> {
    const data = await request<BackendSupplier>(`/suppliers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(body),
    });
    return adaptSupplier(data);
  },

  async deleteSupplier(id: string): Promise<void> {
    await request<void>(`/suppliers/${id}`, { method: 'DELETE' });
  },

  // ── Items ───────────────────────────────────────────────────────────────
  async getItems(categories: Category[], suppliers: Supplier[]): Promise<InventoryItem[]> {
    const data = await request<BackendItem[]>('/items');
    return data.map(bi => adaptItem(bi, categories, suppliers));
  },

  async getItem(id: string): Promise<InventoryItem> {
    const data = await request<BackendItemDetail>(`/items/${id}`);
    return adaptItemDetail(data);
  },

  async createItem(body: {
    name: string; sku: string; price: number; unit: string;
    description?: string; category_id?: string; supplier_id?: string;
    initial_quantity?: number;
  }): Promise<BackendItem> {
    return request<BackendItem>('/items', {
      method: 'POST',
      body: JSON.stringify(body),
    });
  },

  async updateItem(id: string, body: {
    name?: string; sku?: string; price?: number; unit?: string;
    description?: string; category_id?: string; supplier_id?: string;
  }): Promise<BackendItem> {
    return request<BackendItem>(`/items/${id}`, {
      method: 'PUT',
      body: JSON.stringify(body),
    });
  },

  async deleteItem(id: string): Promise<void> {
    await request<void>(`/items/${id}`, { method: 'DELETE' });
  },

  // ── Transactions (Activity Log) ────────────────────────────────────────
  async getTransactions(items: InventoryItem[]): Promise<ActivityLog[]> {
    const data = await request<BackendTransaction[]>('/transactions');
    return data.map(bt => adaptTransaction(bt, items));
  },

  async createTransaction(body: {
    item_id: string; quantity: number; type: string; reason?: string;
  }): Promise<BackendTransaction> {
    return request<BackendTransaction>('/transactions', {
      method: 'POST',
      body: JSON.stringify(body),
    });
  },

  // ── Locations (no backend endpoint) ────────────────────────────────────
  async getLocations(): Promise<Location[]> {
    return [];
  },
};
