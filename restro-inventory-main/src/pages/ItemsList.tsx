import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Plus, AlertTriangle, ChevronDown, ChevronUp, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { supabase } from '../lib/supabase';
import { formatCurrency } from '../lib/utils';

type SortKey = 'name' | 'sku' | 'stock_quantity' | 'unit_cost';

export default function ItemsList() {
  const navigate = useNavigate();
  const { items, categories, refreshData } = useApp();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortAsc, setSortAsc] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  function handleSort(key: SortKey) {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(true); }
  }

  // Live search filter with memoization
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return items
      .filter((item) => {
        const matchSearch = !q ||
          item.name.toLowerCase().includes(q) ||
          item.sku.toLowerCase().includes(q) ||
          (item.suppliers?.name ?? '').toLowerCase().includes(q);
        const matchCat = !selectedCategory || item.category_id === selectedCategory;
        return matchSearch && matchCat;
      })
      .sort((a, b) => {
        let av: string | number = a[sortKey] ?? '';
        let bv: string | number = b[sortKey] ?? '';
        if (typeof av === 'string') av = av.toLowerCase();
        if (typeof bv === 'string') bv = bv.toLowerCase();
        if (av < bv) return sortAsc ? -1 : 1;
        if (av > bv) return sortAsc ? 1 : -1;
        return 0;
      });
  }, [items, search, selectedCategory, sortKey, sortAsc]);

  function SortHeader({ label, k }: { label: string; k: SortKey }) {
    return (
      <button
        className="flex items-center gap-1 text-gray-400 font-medium text-xs uppercase tracking-wider hover:text-white transition"
        onClick={() => handleSort(k)}
      >
        {label}
        {sortKey === k ? (sortAsc ? <ChevronUp size={12} /> : <ChevronDown size={12} />) : null}
      </button>
    );
  }

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search items, SKUs, suppliers..."
            className="w-full bg-gray-800 border border-gray-700 text-gray-300 text-sm pl-9 pr-4 py-2 rounded-lg focus:outline-none focus:border-red-600 placeholder-gray-600"
            autoFocus
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
              <X size={12} />
            </button>
          )}
        </div>

        <div className="relative">
          <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-gray-800 border border-gray-700 text-gray-300 text-sm pl-9 pr-8 py-2 rounded-lg focus:outline-none focus:border-red-600 appearance-none"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
        >
          <Plus size={14} />
          Add Item
        </button>
      </div>

      {/* Stats strip */}
      <div className="flex gap-4 text-sm">
        <span className="text-gray-400">{filtered.length} items</span>
        {filtered.filter((i) => i.stock_quantity <= i.reorder_level).length > 0 && (
          <span className="text-red-400 flex items-center gap-1">
            <AlertTriangle size={13} />
            {filtered.filter((i) => i.stock_quantity <= i.reorder_level).length} low stock
          </span>
        )}
      </div>

      {/* Table */}
      <div className="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700 bg-gray-850">
                <th className="text-left px-5 py-3 w-10"></th>
                <th className="text-left px-5 py-3"><SortHeader label="Name" k="name" /></th>
                <th className="text-left px-5 py-3"><SortHeader label="SKU" k="sku" /></th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium text-xs uppercase tracking-wider">Category</th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium text-xs uppercase tracking-wider">Location</th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium text-xs uppercase tracking-wider">Supplier</th>
                <th className="text-left px-5 py-3"><SortHeader label="Stock" k="stock_quantity" /></th>
                <th className="text-left px-5 py-3"><SortHeader label="Unit Cost" k="unit_cost" /></th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium text-xs uppercase tracking-wider">Total Value</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700/50">
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={10} className="text-center py-12 text-gray-500">No items found</td>
                </tr>
              )}
              {filtered.map((item) => {
                const isLow = item.stock_quantity <= item.reorder_level;
                return (
                  <tr
                    key={item.id}
                    className="hover:bg-gray-750 transition cursor-pointer group"
                    onClick={() => navigate(`/items/${item.id}`)}
                  >
                    <td className="px-5 py-3">
                      <div className="w-9 h-9 rounded-lg overflow-hidden bg-gray-700 flex-shrink-0">
                        {item.image_url ? (
                          <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-500 text-xs">
                            {item.name.charAt(0)}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <p className="text-gray-200 font-medium text-sm group-hover:text-white transition">{item.name}</p>
                      {item.key_ingredients && (
                        <p className="text-gray-500 text-xs truncate max-w-48">{item.key_ingredients}</p>
                      )}
                    </td>
                    <td className="px-5 py-3 text-gray-400 text-sm font-mono">{item.sku}</td>
                    <td className="px-5 py-3">
                      <span className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full">{item.categories?.name ?? '—'}</span>
                    </td>
                    <td className="px-5 py-3 text-gray-400 text-sm">{item.locations?.name ?? '—'}</td>
                    <td className="px-5 py-3 text-gray-400 text-sm">{item.suppliers?.name ?? '—'}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1.5">
                        {isLow && <AlertTriangle size={12} className="text-red-400 flex-shrink-0" />}
                        <span className={`text-sm font-semibold ${isLow ? 'text-red-400' : 'text-green-400'}`}>
                          {item.stock_quantity}
                        </span>
                        <span className="text-gray-500 text-xs">{item.unit}</span>
                      </div>
                      {isLow && (
                        <p className="text-red-500 text-xs">Reorder at {item.reorder_level}</p>
                      )}
                    </td>
                    <td className="px-5 py-3 text-gray-300 text-sm">{formatCurrency(item.unit_cost)}</td>
                    <td className="px-5 py-3 text-gray-300 text-sm font-medium">
                      {formatCurrency(item.stock_quantity * item.unit_cost)}
                    </td>
                    <td className="px-5 py-3">
                      <span className="text-xs text-gray-500 group-hover:text-red-400 transition font-medium">View →</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showAddModal && (
        <AddItemModal onClose={() => setShowAddModal(false)} onSaved={() => { setShowAddModal(false); refreshData(); }} />
      )}
    </div>
  );
}

function AddItemModal({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const { categories, locations, suppliers } = useApp();
  const [form, setForm] = useState({
    name: '', sku: '', category_id: categories[0]?.id ?? '', location_id: locations[0]?.id ?? '',
    supplier_id: suppliers[0]?.id ?? '', stock_quantity: 0, reorder_level: 5,
    unit_cost: 0, unit: 'kg', description: '', key_ingredients: '', item_type: 'ingredient',
    image_url: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.sku) { setError('Name and SKU are required'); return; }
    setSaving(true);
    setError('');
    const { error: err } = await supabase.from('inventory_items').insert([form]);
    if (err) { setError(err.message); setSaving(false); return; }
    onSaved();
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <h2 className="text-white font-semibold">Add New Item</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition">
            <X size={18} />
          </button>
        </div>
        <form onSubmit={handleSave} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-gray-400 text-xs font-medium block mb-1">Item Name *</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600" placeholder="e.g. Dal Bhat Set" />
            </div>
            <div>
              <label className="text-gray-400 text-xs font-medium block mb-1">SKU *</label>
              <input value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600" placeholder="MC-100" />
            </div>
            <div>
              <label className="text-gray-400 text-xs font-medium block mb-1">Unit</label>
              <input value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600" placeholder="kg, litre, plate..." />
            </div>
            <div>
              <label className="text-gray-400 text-xs font-medium block mb-1">Stock Quantity</label>
              <input type="number" min={0} value={form.stock_quantity} onChange={(e) => setForm({ ...form, stock_quantity: Number(e.target.value) })}
                className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600" />
            </div>
            <div>
              <label className="text-gray-400 text-xs font-medium block mb-1">Reorder Level</label>
              <input type="number" min={0} value={form.reorder_level} onChange={(e) => setForm({ ...form, reorder_level: Number(e.target.value) })}
                className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600" />
            </div>
            <div>
              <label className="text-gray-400 text-xs font-medium block mb-1">Unit Cost ($)</label>
              <input type="number" step="0.01" min={0} value={form.unit_cost} onChange={(e) => setForm({ ...form, unit_cost: Number(e.target.value) })}
                className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600" />
            </div>
            <div>
              <label className="text-gray-400 text-xs font-medium block mb-1">Category</label>
              <select value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600">
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-gray-400 text-xs font-medium block mb-1">Location</label>
              <select value={form.location_id} onChange={(e) => setForm({ ...form, location_id: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600">
                {locations.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>
            </div>
            <div className="col-span-2">
              <label className="text-gray-400 text-xs font-medium block mb-1">Supplier</label>
              <select value={form.supplier_id} onChange={(e) => setForm({ ...form, supplier_id: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600">
                {suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div className="col-span-2">
              <label className="text-gray-400 text-xs font-medium block mb-1">Key Ingredients</label>
              <input value={form.key_ingredients} onChange={(e) => setForm({ ...form, key_ingredients: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600" placeholder="e.g. Rice, lentils, ghee" />
            </div>
            <div className="col-span-2">
              <label className="text-gray-400 text-xs font-medium block mb-1">Image URL</label>
              <input value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600" placeholder="https://..." />
            </div>
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 bg-gray-700 hover:bg-gray-600 text-gray-300 text-sm font-medium py-2.5 rounded-lg transition">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="flex-1 bg-red-700 hover:bg-red-600 disabled:opacity-50 text-white text-sm font-medium py-2.5 rounded-lg transition">
              {saving ? 'Saving...' : 'Add Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
