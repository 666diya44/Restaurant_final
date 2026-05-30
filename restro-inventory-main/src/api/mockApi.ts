import type { InventoryItem, Category, Location, Supplier, ActivityLog } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  async getItems(): Promise<InventoryItem[]> {
    await delay(400);
    return [
      {
        id: 'd1b2c3d4-0001-0001-0001-000000000001', name: 'Dal Bhat Set', sku: 'MC-001', category_id: 'a1b2c3d4-0001-0001-0001-000000000001',
        location_id: 'b1b2c3d4-0001-0001-0001-000000000001', supplier_id: 'c1b2c3d4-0001-0001-0001-000000000005', stock_quantity: 45, reorder_level: 10,
        unit_cost: 8.50, unit: 'portion', image_url: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=400',
        description: 'Traditional Nepali thali with lentil soup', key_ingredients: 'Lentils, rice, vegetables, ghee, pickles', item_type: 'dish',
        is_active: true, created_at: '2026-05-20T00:00:00Z', updated_at: '2026-05-20T00:00:00Z',
        categories: { id: 'a1b2c3d4-0001-0001-0001-000000000001', name: 'Main Course', icon: 'utensils', color: '#dc2626', description: 'Dal bhat, momo, curry dishes', created_at: '2026-05-20T00:00:00Z' },
        locations: { id: 'b1b2c3d4-0001-0001-0001-000000000001', name: 'Main Kitchen', address: 'Ground Floor', type: 'kitchen', description: 'Primary cooking area', capacity: 500, created_at: '2026-05-20T00:00:00Z' },
        suppliers: { id: 'c1b2c3d4-0001-0001-0001-000000000005', name: 'Terai Grain House', contact_name: 'Bikash Gurung', email: 'bikash@teraigrain.np', phone: '+977-1-4456789', reliability: 'High', lead_time_days: 2, specialty: 'Rice, lentils, flour', notes: 'Direct from Terai farms', created_at: '2026-05-20T00:00:00Z' }
      },
      {
        id: 'd1b2c3d4-0001-0001-0001-000000000002', name: 'Buff Momo', sku: 'MC-002', category_id: 'a1b2c3d4-0001-0001-0001-000000000001',
        location_id: 'b1b2c3d4-0001-0001-0001-000000000001', supplier_id: 'c1b2c3d4-0001-0001-0001-000000000003', stock_quantity: 8, reorder_level: 15,
        unit_cost: 6.75, unit: 'plate', image_url: 'https://images.pexels.com/photos/6941034/pexels-photo-6941034.jpeg?auto=compress&cs=tinysrgb&w=400',
        description: 'Steamed dumplings with buffalo filling', key_ingredients: 'Buffalo mince, ginger, garlic, onion, coriander', item_type: 'dish',
        is_active: true, created_at: '2026-05-20T00:00:00Z', updated_at: '2026-05-20T00:00:00Z',
        categories: { id: 'a1b2c3d4-0001-0001-0001-000000000001', name: 'Main Course', icon: 'utensils', color: '#dc2626', description: '', created_at: '2026-05-20T00:00:00Z' },
        locations: { id: 'b1b2c3d4-0001-0001-0001-000000000001', name: 'Main Kitchen', address: 'Ground Floor', type: 'kitchen', description: '', capacity: 500, created_at: '2026-05-20T00:00:00Z' },
        suppliers: { id: 'c1b2c3d4-0001-0001-0001-000000000003', name: 'Valley Butchers', contact_name: 'Samir Patel', email: 'samir@valleybutchers.np', phone: '+977-1-4890123', reliability: 'High', lead_time_days: 1, specialty: 'Premium cuts and buffalo meat', notes: 'Weekly shipments, premium quality', created_at: '2026-05-20T00:00:00Z' }
      },
      {
        id: 'd1b2c3d4-0001-0001-0001-000000000003', name: 'Chicken Sekuwa', sku: 'MC-003', category_id: 'a1b2c3d4-0001-0001-0001-000000000001',
        location_id: 'b1b2c3d4-0001-0001-0001-000000000001', supplier_id: 'c1b2c3d4-0001-0001-0001-000000000003', stock_quantity: 22, reorder_level: 8,
        unit_cost: 12.00, unit: 'plate', image_url: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=400',
        description: 'Grilled spiced chicken skewers', key_ingredients: 'Chicken, jimbu, timur, ginger, garlic', item_type: 'dish',
        is_active: true, created_at: '2026-05-20T00:00:00Z', updated_at: '2026-05-20T00:00:00Z',
        categories: { id: 'a1b2c3d4-0001-0001-0001-000000000001', name: 'Main Course', icon: 'utensils', color: '#dc2626', description: '', created_at: '2026-05-20T00:00:00Z' },
        locations: { id: 'b1b2c3d4-0001-0001-0001-000000000001', name: 'Main Kitchen', address: 'Ground Floor', type: 'kitchen', description: '', capacity: 500, created_at: '2026-05-20T00:00:00Z' },
        suppliers: { id: 'c1b2c3d4-0001-0001-0001-000000000003', name: 'Valley Butchers', contact_name: 'Samir Patel', email: 'samir@valleybutchers.np', phone: '+977-1-4890123', reliability: 'High', lead_time_days: 1, specialty: 'Premium cuts and buffalo meat', notes: '', created_at: '2026-05-20T00:00:00Z' }
      },
      {
        id: 'd1b2c3d4-0001-0001-0001-000000000007', name: 'Masala Chai', sku: 'DR-001', category_id: 'a1b2c3d4-0001-0001-0001-000000000002',
        location_id: 'b1b2c3d4-0001-0001-0001-000000000002', supplier_id: 'c1b2c3d4-0001-0001-0001-000000000002', stock_quantity: 60, reorder_level: 20,
        unit_cost: 2.50, unit: 'cup', image_url: 'https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=400',
        description: 'Spiced milk tea', key_ingredients: 'Tea leaves, milk, cardamom, ginger, cinnamon', item_type: 'beverage',
        is_active: true, created_at: '2026-05-20T00:00:00Z', updated_at: '2026-05-20T00:00:00Z',
        categories: { id: 'a1b2c3d4-0001-0001-0001-000000000002', name: 'Drinks', icon: 'coffee', color: '#b45309', description: '', created_at: '2026-05-20T00:00:00Z' },
        locations: { id: 'b1b2c3d4-0001-0001-0001-000000000002', name: 'Bar & Drinks Station', address: 'Ground Floor', type: 'bar', description: '', capacity: 200, created_at: '2026-05-20T00:00:00Z' },
        suppliers: { id: 'c1b2c3d4-0001-0001-0001-000000000002', name: 'Kathmandu Spice Co.', contact_name: 'Sita Rai', email: 'sita@ktmspice.np', phone: '+977-1-4567890', reliability: 'High', lead_time_days: 2, specialty: 'Authentic masala blends', notes: '', created_at: '2026-05-20T00:00:00Z' }
      },
      {
        id: 'd1b2c3d4-0001-0001-0001-000000000011', name: 'Basmati Rice', sku: 'IN-001', category_id: 'a1b2c3d4-0001-0001-0001-000000000003',
        location_id: 'b1b2c3d4-0001-0001-0001-000000000003', supplier_id: 'c1b2c3d4-0001-0001-0001-000000000005', stock_quantity: 120, reorder_level: 30,
        unit_cost: 1.20, unit: 'kg', image_url: 'https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg?auto=compress&cs=tinysrgb&w=400',
        description: 'Premium long grain basmati rice', key_ingredients: '', item_type: 'ingredient',
        is_active: true, created_at: '2026-05-20T00:00:00Z', updated_at: '2026-05-20T00:00:00Z',
        categories: { id: 'a1b2c3d4-0001-0001-0001-000000000003', name: 'Ingredients', icon: 'package', color: '#166534', description: '', created_at: '2026-05-20T00:00:00Z' },
        locations: { id: 'b1b2c3d4-0001-0001-0001-000000000003', name: 'Dry Storage', address: 'Basement Level 1', type: 'storage', description: '', capacity: 1000, created_at: '2026-05-20T00:00:00Z' },
        suppliers: { id: 'c1b2c3d4-0001-0001-0001-000000000005', name: 'Terai Grain House', contact_name: 'Bikash Gurung', email: 'bikash@teraigrain.np', phone: '+977-1-4456789', reliability: 'High', lead_time_days: 2, specialty: 'Rice, lentils, flour', notes: '', created_at: '2026-05-20T00:00:00Z' }
      },
    ];
  },

  async getCategories(): Promise<Category[]> {
    await delay(400);
    return [
      { id: 'a1b2c3d4-0001-0001-0001-000000000001', name: 'Main Course', icon: 'utensils', color: '#dc2626', description: 'Dal bhat, momo, curry dishes', created_at: '2026-05-20T00:00:00Z' },
      { id: 'a1b2c3d4-0001-0001-0001-000000000002', name: 'Drinks', icon: 'coffee', color: '#b45309', description: 'Chai, lassi, raksi, tongba', created_at: '2026-05-20T00:00:00Z' },
      { id: 'a1b2c3d4-0001-0001-0001-000000000003', name: 'Ingredients', icon: 'package', color: '#166534', description: 'Core cooking ingredients', created_at: '2026-05-20T00:00:00Z' },
      { id: 'a1b2c3d4-0001-0001-0001-000000000004', name: 'Spices', icon: 'flame', color: '#c2410c', description: 'Masala and spice blends', created_at: '2026-05-20T00:00:00Z' },
    ];
  },

  async getLocations(): Promise<Location[]> {
    await delay(400);
    return [
      { id: 'b1b2c3d4-0001-0001-0001-000000000001', name: 'Main Kitchen', address: 'Ground Floor', type: 'kitchen', description: 'Primary cooking area', capacity: 500, created_at: '2026-05-20T00:00:00Z' },
      { id: 'b1b2c3d4-0001-0001-0001-000000000002', name: 'Bar & Drinks Station', address: 'Ground Floor', type: 'bar', description: 'Drinks and beverage station', capacity: 200, created_at: '2026-05-20T00:00:00Z' },
      { id: 'b1b2c3d4-0001-0001-0001-000000000003', name: 'Dry Storage', address: 'Basement Level 1', type: 'storage', description: 'Dry goods and spices', capacity: 1000, created_at: '2026-05-20T00:00:00Z' },
      { id: 'b1b2c3d4-0001-0001-0001-000000000004', name: 'Cold Storage', address: 'Basement Level 1', type: 'cold_storage', description: 'Refrigerated meats and dairy', capacity: 300, created_at: '2026-05-20T00:00:00Z' },
    ];
  },

  async getSuppliers(): Promise<Supplier[]> {
    await delay(400);
    return [
      { id: 'c1b2c3d4-0001-0001-0001-000000000001', name: 'Himalayan Farms', contact_name: 'Ramesh Thapa', email: 'ramesh@himalayanfarms.np', phone: '+977-1-4234567', reliability: 'High', lead_time_days: 1, specialty: 'Fresh vegetables and dairy', notes: 'Local organic farm near Kathmandu', created_at: '2026-05-20T00:00:00Z' },
      { id: 'c1b2c3d4-0001-0001-0001-000000000002', name: 'Kathmandu Spice Co.', contact_name: 'Sita Rai', email: 'sita@ktmspice.np', phone: '+977-1-4567890', reliability: 'High', lead_time_days: 2, specialty: 'Authentic masala blends', notes: 'Traditional spice blends since 1985', created_at: '2026-05-20T00:00:00Z' },
      { id: 'c1b2c3d4-0001-0001-0001-000000000003', name: 'Valley Butchers', contact_name: 'Samir Patel', email: 'samir@valleybutchers.np', phone: '+977-1-4890123', reliability: 'High', lead_time_days: 1, specialty: 'Premium cuts and buffalo meat', notes: 'Weekly shipments, premium quality', created_at: '2026-05-20T00:00:00Z' },
      { id: 'c1b2c3d4-0001-0001-0001-000000000004', name: 'Nepal Beverages Ltd.', contact_name: 'Priya Shrestha', email: 'priya@nepalbev.np', phone: '+977-1-4123456', reliability: 'Medium', lead_time_days: 3, specialty: 'Tongba, raksi, imported drinks', notes: 'Traditional and modern beverages', created_at: '2026-05-20T00:00:00Z' },
      { id: 'c1b2c3d4-0001-0001-0001-000000000005', name: 'Terai Grain House', contact_name: 'Bikash Gurung', email: 'bikash@teraigrain.np', phone: '+977-1-4456789', reliability: 'High', lead_time_days: 2, specialty: 'Rice, lentils, flour', notes: 'Direct from Terai farms', created_at: '2026-05-20T00:00:00Z' },
    ];
  },

  async getActivityLog(): Promise<ActivityLog[]> {
    await delay(400);
    return [
      { id: '1', item_id: 'd1b2c3d4-0001-0001-0001-000000000011', item_name: 'Basmati Rice', action_type: 'ordered', quantity: 50, location: 'Dry Storage', notes: 'Restocked from Terai Grain House', created_at: new Date(Date.now() - 2 * 3600000).toISOString() },
      { id: '2', item_id: 'd1b2c3d4-0001-0001-0001-000000000002', item_name: 'Buffalo Mince', action_type: 'used', quantity: 8, location: 'Main Kitchen', notes: 'Used for momo preparation', created_at: new Date(Date.now() - 4 * 3600000).toISOString() },
      { id: '3', item_id: 'd1b2c3d4-0001-0001-0001-000000000007', item_name: 'Masala Chai', action_type: 'restocked', quantity: 20, location: 'Bar & Drinks Station', notes: 'Morning stock top-up', created_at: new Date(Date.now() - 6 * 3600000).toISOString() },
    ];
  },
};
