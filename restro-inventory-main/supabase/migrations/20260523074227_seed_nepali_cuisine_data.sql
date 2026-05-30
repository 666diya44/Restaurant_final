/*
  # Seed Nepali Cuisine Restaurant Data

  Populates the database with realistic data for a Nepali cuisine restaurant:
  - Categories: Main Course, Drinks, Ingredients, Spices, Suppliers
  - Locations: Main Kitchen, Bar, Dry Storage, Cold Storage, Spice Room
  - Suppliers: Local and regional Nepali food suppliers
  - Inventory Items: Traditional Nepali dishes and ingredients
  - Recent Activity: Sample stock movements
*/

-- Seed Categories
INSERT INTO categories (id, name, icon, color, description) VALUES
  ('a1b2c3d4-0001-0001-0001-000000000001', 'Main Course', 'utensils', '#dc2626', 'Dal bhat, momo, curry dishes'),
  ('a1b2c3d4-0001-0001-0001-000000000002', 'Drinks', 'coffee', '#b45309', 'Chai, lassi, raksi, tongba'),
  ('a1b2c3d4-0001-0001-0001-000000000003', 'Ingredients', 'package', '#166534', 'Core cooking ingredients'),
  ('a1b2c3d4-0001-0001-0001-000000000004', 'Spices', 'flame', '#c2410c', 'Masala and spice blends'),
  ('a1b2c3d4-0001-0001-0001-000000000005', 'Vegetables', 'leaf', '#15803d', 'Fresh vegetables and greens')
ON CONFLICT (id) DO NOTHING;

-- Seed Locations
INSERT INTO locations (id, name, address, type, description, capacity) VALUES
  ('b1b2c3d4-0001-0001-0001-000000000001', 'Main Kitchen', 'Ground Floor', 'kitchen', 'Primary cooking area', 500),
  ('b1b2c3d4-0001-0001-0001-000000000002', 'Bar & Drinks Station', 'Ground Floor', 'bar', 'Drinks and beverage station', 200),
  ('b1b2c3d4-0001-0001-0001-000000000003', 'Dry Storage', 'Basement Level 1', 'storage', 'Dry goods and spices', 1000),
  ('b1b2c3d4-0001-0001-0001-000000000004', 'Cold Storage', 'Basement Level 1', 'cold_storage', 'Refrigerated meats and dairy', 300),
  ('b1b2c3d4-0001-0001-0001-000000000005', 'Spice Room', 'Ground Floor', 'storage', 'Premium spice blends and masalas', 150)
ON CONFLICT (id) DO NOTHING;

-- Seed Suppliers
INSERT INTO suppliers (id, name, contact_name, email, phone, reliability, lead_time_days, specialty, notes) VALUES
  ('c1b2c3d4-0001-0001-0001-000000000001', 'Himalayan Farms', 'Ramesh Thapa', 'ramesh@himalayanfarms.np', '+977-1-4234567', 'High', 1, 'Fresh vegetables and dairy', 'Local organic farm near Kathmandu'),
  ('c1b2c3d4-0001-0001-0001-000000000002', 'Kathmandu Spice Co.', 'Sita Rai', 'sita@ktmspice.np', '+977-1-4567890', 'High', 2, 'Authentic masala blends', 'Traditional spice blends since 1985'),
  ('c1b2c3d4-0001-0001-0001-000000000003', 'Valley Butchers', 'Samir Patel', 'samir@valleybutchers.np', '+977-1-4890123', 'High', 1, 'Premium cuts and buffalo meat', 'Weekly shipments, premium quality'),
  ('c1b2c3d4-0001-0001-0001-000000000004', 'Nepal Beverages Ltd.', 'Priya Shrestha', 'priya@nepalbev.np', '+977-1-4123456', 'Medium', 3, 'Tongba, raksi, imported drinks', 'Traditional and modern beverages'),
  ('c1b2c3d4-0001-0001-0001-000000000005', 'Terai Grain House', 'Bikash Gurung', 'bikash@teraigrain.np', '+977-1-4456789', 'High', 2, 'Rice, lentils, flour', 'Direct from Terai farms')
ON CONFLICT (id) DO NOTHING;

-- Seed Inventory Items
INSERT INTO inventory_items (id, name, sku, category_id, location_id, supplier_id, stock_quantity, reorder_level, unit_cost, unit, image_url, description, key_ingredients, item_type) VALUES
  -- Main Course dishes
  ('d1b2c3d4-0001-0001-0001-000000000001', 'Dal Bhat Set', 'MC-001', 'a1b2c3d4-0001-0001-0001-000000000001', 'b1b2c3d4-0001-0001-0001-000000000001', 'c1b2c3d4-0001-0001-0001-000000000005', 45, 10, 8.50, 'portion', 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=400', 'Traditional Nepali thali with lentil soup', 'Lentils, rice, vegetables, ghee, pickles', 'dish'),
  ('d1b2c3d4-0001-0001-0001-000000000002', 'Buff Momo', 'MC-002', 'a1b2c3d4-0001-0001-0001-000000000001', 'b1b2c3d4-0001-0001-0001-000000000001', 'c1b2c3d4-0001-0001-0001-000000000003', 8, 15, 6.75, 'plate', 'https://images.pexels.com/photos/6941034/pexels-photo-6941034.jpeg?auto=compress&cs=tinysrgb&w=400', 'Steamed dumplings with buffalo filling', 'Buffalo mince, ginger, garlic, onion, coriander', 'dish'),
  ('d1b2c3d4-0001-0001-0001-000000000003', 'Chicken Sekuwa', 'MC-003', 'a1b2c3d4-0001-0001-0001-000000000001', 'b1b2c3d4-0001-0001-0001-000000000001', 'c1b2c3d4-0001-0001-0001-000000000003', 22, 8, 12.00, 'plate', 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=400', 'Grilled spiced chicken skewers', 'Chicken, jimbu, timur, ginger, garlic', 'dish'),
  ('d1b2c3d4-0001-0001-0001-000000000004', 'Goat Curry', 'MC-004', 'a1b2c3d4-0001-0001-0001-000000000001', 'b1b2c3d4-0001-0001-0001-000000000001', 'c1b2c3d4-0001-0001-0001-000000000003', 3, 6, 14.50, 'portion', 'https://images.pexels.com/photos/7625056/pexels-photo-7625056.jpeg?auto=compress&cs=tinysrgb&w=400', 'Slow cooked goat in Nepali spices', 'Goat meat, timur, masala, turmeric, onion', 'dish'),
  ('d1b2c3d4-0001-0001-0001-000000000005', 'Thukpa Noodle Soup', 'MC-005', 'a1b2c3d4-0001-0001-0001-000000000001', 'b1b2c3d4-0001-0001-0001-000000000001', 'c1b2c3d4-0001-0001-0001-000000000001', 18, 5, 9.25, 'bowl', 'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=400', 'Tibetan-style noodle soup', 'Noodles, vegetables, broth, chili, herbs', 'dish'),
  ('d1b2c3d4-0001-0001-0001-000000000006', 'Aloo Tama', 'MC-006', 'a1b2c3d4-0001-0001-0001-000000000001', 'b1b2c3d4-0001-0001-0001-000000000001', 'c1b2c3d4-0001-0001-0001-000000000001', 30, 8, 7.00, 'portion', 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=400', 'Potato and bamboo shoot curry', 'Potato, bamboo shoot, black eyed peas, turmeric', 'dish'),

  -- Drinks
  ('d1b2c3d4-0001-0001-0001-000000000007', 'Masala Chai', 'DR-001', 'a1b2c3d4-0001-0001-0001-000000000002', 'b1b2c3d4-0001-0001-0001-000000000002', 'c1b2c3d4-0001-0001-0001-000000000002', 60, 20, 2.50, 'cup', 'https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=400', 'Spiced milk tea', 'Tea leaves, milk, cardamom, ginger, cinnamon', 'beverage'),
  ('d1b2c3d4-0001-0001-0001-000000000008', 'Mango Lassi', 'DR-002', 'a1b2c3d4-0001-0001-0001-000000000002', 'b1b2c3d4-0001-0001-0001-000000000002', 'c1b2c3d4-0001-0001-0001-000000000001', 25, 10, 3.50, 'glass', 'https://images.pexels.com/photos/3727252/pexels-photo-3727252.jpeg?auto=compress&cs=tinysrgb&w=400', 'Yogurt based mango drink', 'Yogurt, mango pulp, sugar, cardamom', 'beverage'),
  ('d1b2c3d4-0001-0001-0001-000000000009', 'Tongba', 'DR-003', 'a1b2c3d4-0001-0001-0001-000000000002', 'b1b2c3d4-0001-0001-0001-000000000002', 'c1b2c3d4-0001-0001-0001-000000000004', 4, 8, 5.00, 'pot', 'https://images.pexels.com/photos/1283219/pexels-photo-1283219.jpeg?auto=compress&cs=tinysrgb&w=400', 'Traditional fermented millet beer', 'Fermented millet, hot water', 'beverage'),
  ('d1b2c3d4-0001-0001-0001-000000000010', 'Lemon Ginger Water', 'DR-004', 'a1b2c3d4-0001-0001-0001-000000000002', 'b1b2c3d4-0001-0001-0001-000000000002', 'c1b2c3d4-0001-0001-0001-000000000001', 40, 15, 1.75, 'glass', 'https://images.pexels.com/photos/1194030/pexels-photo-1194030.jpeg?auto=compress&cs=tinysrgb&w=400', 'Fresh lemon ginger infused water', 'Lemon, ginger, honey, water', 'beverage'),

  -- Core Ingredients
  ('d1b2c3d4-0001-0001-0001-000000000011', 'Basmati Rice', 'IN-001', 'a1b2c3d4-0001-0001-0001-000000000003', 'b1b2c3d4-0001-0001-0001-000000000003', 'c1b2c3d4-0001-0001-0001-000000000005', 120, 30, 1.20, 'kg', 'https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg?auto=compress&cs=tinysrgb&w=400', 'Premium long grain basmati rice', '', 'ingredient'),
  ('d1b2c3d4-0001-0001-0001-000000000012', 'Red Lentils (Masoor)', 'IN-002', 'a1b2c3d4-0001-0001-0001-000000000003', 'b1b2c3d4-0001-0001-0001-000000000003', 'c1b2c3d4-0001-0001-0001-000000000005', 2, 15, 0.95, 'kg', 'https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg?auto=compress&cs=tinysrgb&w=400', 'Traditional red lentils for dal', '', 'ingredient'),
  ('d1b2c3d4-0001-0001-0001-000000000013', 'Buffalo Mince', 'IN-003', 'a1b2c3d4-0001-0001-0001-000000000003', 'b1b2c3d4-0001-0001-0001-000000000004', 'c1b2c3d4-0001-0001-0001-000000000003', 15, 5, 8.50, 'kg', 'https://images.pexels.com/photos/1251208/pexels-photo-1251208.jpeg?auto=compress&cs=tinysrgb&w=400', 'Fresh buffalo mince for momo', '', 'ingredient'),
  ('d1b2c3d4-0001-0001-0001-000000000014', 'Ghee', 'IN-004', 'a1b2c3d4-0001-0001-0001-000000000003', 'b1b2c3d4-0001-0001-0001-000000000003', 'c1b2c3d4-0001-0001-0001-000000000001', 8, 3, 12.00, 'litre', 'https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg?auto=compress&cs=tinysrgb&w=400', 'Clarified butter for cooking', '', 'ingredient'),

  -- Spices
  ('d1b2c3d4-0001-0001-0001-000000000015', 'Timur (Sichuan Pepper)', 'SP-001', 'a1b2c3d4-0001-0001-0001-000000000004', 'b1b2c3d4-0001-0001-0001-000000000005', 'c1b2c3d4-0001-0001-0001-000000000002', 5, 2, 18.00, 'kg', 'https://images.pexels.com/photos/2802527/pexels-photo-2802527.jpeg?auto=compress&cs=tinysrgb&w=400', 'Nepalese Sichuan pepper, essential spice', '', 'spice'),
  ('d1b2c3d4-0001-0001-0001-000000000016', 'Jimbu (Himalayan Herb)', 'SP-002', 'a1b2c3d4-0001-0001-0001-000000000004', 'b1b2c3d4-0001-0001-0001-000000000005', 'c1b2c3d4-0001-0001-0001-000000000002', 3, 2, 22.00, 'kg', 'https://images.pexels.com/photos/2802527/pexels-photo-2802527.jpeg?auto=compress&cs=tinysrgb&w=400', 'Dried Himalayan herb for tempering', '', 'spice'),
  ('d1b2c3d4-0001-0001-0001-000000000017', 'Nepali Garam Masala', 'SP-003', 'a1b2c3d4-0001-0001-0001-000000000004', 'b1b2c3d4-0001-0001-0001-000000000005', 'c1b2c3d4-0001-0001-0001-000000000002', 12, 4, 15.00, 'kg', 'https://images.pexels.com/photos/2802527/pexels-photo-2802527.jpeg?auto=compress&cs=tinysrgb&w=400', 'Traditional Nepali spice blend', '', 'spice')
ON CONFLICT (id) DO NOTHING;

-- Seed Activity Log
INSERT INTO activity_log (item_name, action_type, quantity, location, notes, created_at) VALUES
  ('Basmati Rice', 'ordered', 50, 'Dry Storage', 'Restocked from Terai Grain House', now() - interval '2 hours'),
  ('Buffalo Mince', 'used', 8, 'Main Kitchen', 'Used for momo preparation', now() - interval '4 hours'),
  ('Masala Chai', 'restocked', 20, 'Bar & Drinks Station', 'Morning stock top-up', now() - interval '6 hours'),
  ('Goat Curry', 'adjusted', -2, 'Main Kitchen', 'Stock count correction', now() - interval '1 day'),
  ('Timur', 'ordered', 3, 'Spice Room', 'Ordered from Kathmandu Spice Co.', now() - interval '1 day'),
  ('Dal Bhat Set', 'used', 15, 'Main Kitchen', 'Lunch service', now() - interval '2 days'),
  ('Tongba', 'restocked', 12, 'Bar & Drinks Station', 'Weekly delivery from Nepal Beverages', now() - interval '2 days'),
  ('Red Lentils (Masoor)', 'used', 10, 'Main Kitchen', 'Dal preparation for dinner', now() - interval '3 days');
