import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, Package, MapPin, Truck, Edit2, Save, X, ChefHat, Tag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { apiClient } from '../api/apiClient';
import { formatCurrency, formatDistanceToNow } from '../lib/utils';

export default function ItemDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { items, activityLog, refreshData, categories, locations, suppliers } = useApp();
  const item = items.find((i) => i.id === id);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<Record<string, string | number>>({});
  const [saving, setSaving] = useState(false);
  const [adjQty, setAdjQty] = useState('');
  const [adjType, setAdjType] = useState<'add' | 'remove'>('add');
  const [adjNotes, setAdjNotes] = useState('');
  const [adjSaving, setAdjSaving] = useState(false);

  if (!item) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <Package size={40} className="text-gray-600 mb-3" />
        <p className="text-gray-400">Item not found</p>
        <button onClick={() => navigate('/items')} className="mt-3 text-red-400 hover:underline text-sm">
          Back to inventory
        </button>
      </div>
    );
  }

  const itemActivity = activityLog.filter((l) => l.item_id === item.id || l.item_name === item.name).slice(0, 8);
  const isLow = item.stock_quantity <= item.reorder_level;

  function startEdit() {
    setForm({
      name: item!.name,
      sku: item!.sku,
      stock_quantity: item!.stock_quantity,
      reorder_level: item!.reorder_level,
      unit_cost: item!.unit_cost,
      unit: item!.unit,
      description: item!.description,
      key_ingredients: item!.key_ingredients,
      category_id: item!.category_id,
      location_id: item!.location_id,
      supplier_id: item!.supplier_id,
      image_url: item!.image_url,
    });
    setEditing(true);
  }

  async function handleSave() {
    setSaving(true);
    try {
      await apiClient.updateItem(item!.id, {
        name: String(form.name),
        sku: String(form.sku),
        price: Number(form.unit_cost),
        unit: String(form.unit),
        description: String(form.description || ''),
        category_id: String(form.category_id) || undefined,
        supplier_id: String(form.supplier_id) || undefined,
      });
      setEditing(false);
      refreshData();
    } catch (err) {
      console.error('Failed to save item:', err);
    }
    setSaving(false);
  }

  async function handleAdjust() {
    if (!adjQty || Number(adjQty) <= 0) return;
    setAdjSaving(true);
    try {
      const txType = adjType === 'add' ? 'IN' : 'OUT';
      const qty = adjType === 'add' ? Number(adjQty) : -Number(adjQty);
      await apiClient.createTransaction({
        item_id: item.id,
        quantity: qty,
        type: txType,
        reason: adjNotes || undefined,
      });
      setAdjQty('');
      setAdjNotes('');
      refreshData();
    } catch (err) {
      console.error('Failed to adjust stock:', err);
    }
    setAdjSaving(false);
  }

  const F = ({ label, field, type = 'text' }: { label: string; field: string; type?: string }) => (
    <div>
      <label className="text-gray-400 text-xs font-medium block mb-1">{label}</label>
      {editing ? (
        <input
          type={type}
          value={form[field] as string}
          onChange={(e) => setForm({ ...form, [field]: type === 'number' ? Number(e.target.value) : e.target.value })}
          className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600"
        />
      ) : (
        <p className="text-gray-200 text-sm py-2">{String(item[field as keyof typeof item] ?? '—')}</p>
      )}
    </div>
  );

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Back + Actions */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/items')}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition text-sm"
        >
          <ArrowLeft size={16} />
          Back to inventory
        </button>
        <div className="flex gap-2">
          {editing ? (
            <>
              <button onClick={() => setEditing(false)} className="flex items-center gap-2 text-gray-400 border border-gray-600 px-3 py-1.5 rounded-lg hover:bg-gray-700 transition text-sm">
                <X size={14} /> Cancel
              </button>
              <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 bg-red-700 hover:bg-red-600 disabled:opacity-50 text-white px-3 py-1.5 rounded-lg transition text-sm">
                <Save size={14} /> {saving ? 'Saving...' : 'Save'}
              </button>
            </>
          ) : (
            <button onClick={startEdit} className="flex items-center gap-2 border border-gray-600 text-gray-300 px-3 py-1.5 rounded-lg hover:bg-gray-700 transition text-sm">
              <Edit2 size={14} /> Edit
            </button>
          )}
        </div>
      </div>

      {/* Main card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: image + core info */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden">
            {/* Image / Hero */}
            <div className="relative h-48 bg-gray-700 overflow-hidden">
              {(editing ? form.image_url : item.image_url) ? (
                <img
                  src={editing ? String(form.image_url) : item.image_url}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ChefHat size={48} className="text-gray-500" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
              <div className="absolute bottom-4 left-5">
                {isLow && (
                  <span className="flex items-center gap-1.5 text-xs font-semibold bg-red-700/90 text-white px-2.5 py-1 rounded-full">
                    <AlertTriangle size={11} /> Low Stock
                  </span>
                )}
              </div>
            </div>

            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <F label="Item Name" field="name" />
                <F label="SKU" field="sku" />
                <F label="Unit" field="unit" />
                <F label="Item Type" field="item_type" />
                <div>
                  <label className="text-gray-400 text-xs font-medium block mb-1">Category</label>
                  {editing ? (
                    <select value={String(form.category_id)} onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                      className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600">
                      {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  ) : (
                    <p className="text-gray-200 text-sm py-2">{item.categories?.name ?? '—'}</p>
                  )}
                </div>
                <div>
                  <label className="text-gray-400 text-xs font-medium block mb-1">Supplier</label>
                  {editing ? (
                    <select value={String(form.supplier_id)} onChange={(e) => setForm({ ...form, supplier_id: e.target.value })}
                      className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600">
                      {suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                  ) : (
                    <p className="text-gray-200 text-sm py-2">{item.suppliers?.name ?? '—'}</p>
                  )}
                </div>
              </div>
              <div>
                <label className="text-gray-400 text-xs font-medium block mb-1">Key Ingredients</label>
                {editing ? (
                  <input value={String(form.key_ingredients)} onChange={(e) => setForm({ ...form, key_ingredients: e.target.value })}
                    className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600" />
                ) : (
                  <p className="text-gray-300 text-sm py-2">{item.key_ingredients || '—'}</p>
                )}
              </div>
              {editing && (
                <div>
                  <label className="text-gray-400 text-xs font-medium block mb-1">Image URL</label>
                  <input value={String(form.image_url)} onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                    className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600" placeholder="https://..." />
                </div>
              )}
            </div>
          </div>

          {/* Activity */}
          <div className="bg-gray-800 border border-gray-700 rounded-xl p-5">
            <h3 className="text-white font-semibold text-sm mb-4">Activity History</h3>
            {itemActivity.length === 0 ? (
              <p className="text-gray-500 text-sm">No activity recorded</p>
            ) : (
              <div className="space-y-3">
                {itemActivity.map((log) => {
                  const colors: Record<string, string> = {
                    ordered: 'bg-blue-900/30 text-blue-400',
                    used: 'bg-amber-900/30 text-amber-400',
                    restocked: 'bg-green-900/30 text-green-400',
                    adjusted: 'bg-gray-700 text-gray-400',
                  };
                  return (
                    <div key={log.id} className="flex items-start gap-3 py-2 border-b border-gray-700/50 last:border-0">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${colors[log.action_type]}`}>
                        {log.action_type}
                      </span>
                      <div className="flex-1">
                        <p className="text-gray-300 text-sm">Qty: {log.quantity}</p>
                        {log.notes && <p className="text-gray-500 text-xs">{log.notes}</p>}
                      </div>
                      <span className="text-gray-500 text-xs">{formatDistanceToNow(log.created_at)}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right: stock + meta */}
        <div className="space-y-5">
          {/* Stock card */}
          <div className="bg-gray-800 border border-gray-700 rounded-xl p-5">
            <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-4">Stock Status</h3>
            <div className="space-y-4">
              <div className="text-center py-4">
                <p className={`text-5xl font-bold ${isLow ? 'text-red-400' : 'text-green-400'}`}>
                  {item.stock_quantity}
                </p>
                <p className="text-gray-400 text-sm mt-1">{item.unit} in stock</p>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all ${isLow ? 'bg-red-500' : 'bg-green-500'}`}
                  style={{ width: `${Math.min(100, (item.stock_quantity / Math.max(item.reorder_level * 3, 1)) * 100)}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>0</span>
                <span className="text-amber-400">Reorder: {item.reorder_level}</span>
                <span>{item.reorder_level * 3}+</span>
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="bg-gray-800 border border-gray-700 rounded-xl p-5 space-y-3">
            <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Pricing</h3>
            {editing ? (
              <div className="space-y-3">
                <div>
                  <label className="text-gray-400 text-xs block mb-1">Unit Cost ($)</label>
                  <input type="number" step="0.01" value={Number(form.unit_cost)} onChange={(e) => setForm({ ...form, unit_cost: Number(e.target.value) })}
                    className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600" />
                </div>
                <div>
                  <label className="text-gray-400 text-xs block mb-1">Reorder Level</label>
                  <input type="number" value={Number(form.reorder_level)} onChange={(e) => setForm({ ...form, reorder_level: Number(e.target.value) })}
                    className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600" />
                </div>
              </div>
            ) : (
              <>
                <div className="flex justify-between">
                  <span className="text-gray-400 text-sm">Unit Cost</span>
                  <span className="text-white font-semibold">{formatCurrency(item.unit_cost)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 text-sm">Total Value</span>
                  <span className="text-amber-400 font-semibold">{formatCurrency(item.stock_quantity * item.unit_cost)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 text-sm">Reorder At</span>
                  <span className="text-gray-200">{item.reorder_level} {item.unit}</span>
                </div>
              </>
            )}
          </div>

          {/* Location */}
          <div className="bg-gray-800 border border-gray-700 rounded-xl p-5">
            <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Location</h3>
            <div className="flex items-start gap-2">
              <MapPin size={15} className="text-gray-400 mt-0.5 flex-shrink-0" />
              {editing ? (
                <select value={String(form.location_id)} onChange={(e) => setForm({ ...form, location_id: e.target.value })}
                  className="flex-1 bg-gray-700 border border-gray-600 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600">
                  {locations.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
                </select>
              ) : (
                <div>
                  <p className="text-gray-200 text-sm font-medium">{item.locations?.name ?? '—'}</p>
                  <p className="text-gray-500 text-xs">{item.locations?.address ?? ''}</p>
                </div>
              )}
            </div>
          </div>

          {/* Supplier */}
          <div className="bg-gray-800 border border-gray-700 rounded-xl p-5">
            <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Supplier</h3>
            <div className="flex items-start gap-2">
              <Truck size={15} className="text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-gray-200 text-sm font-medium">{item.suppliers?.name ?? '—'}</p>
                <p className="text-gray-500 text-xs">{item.suppliers?.contact_name ?? ''}</p>
                {item.suppliers?.lead_time_days && (
                  <p className="text-gray-500 text-xs">{item.suppliers.lead_time_days}d lead time</p>
                )}
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="bg-gray-800 border border-gray-700 rounded-xl p-5">
            <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              <span className="flex items-center gap-1 text-xs bg-gray-700 text-gray-300 px-2.5 py-1 rounded-full">
                <Tag size={10} /> {item.item_type}
              </span>
              {item.categories?.name && (
                <span className="flex items-center gap-1 text-xs bg-red-900/30 text-red-300 px-2.5 py-1 rounded-full border border-red-800/30">
                  {item.categories.name}
                </span>
              )}
              {isLow && (
                <span className="flex items-center gap-1 text-xs bg-red-700/20 text-red-400 px-2.5 py-1 rounded-full border border-red-700/30">
                  <AlertTriangle size={10} /> Low Stock
                </span>
              )}
            </div>
          </div>

          {/* Adjust stock */}
          <div className="bg-gray-800 border border-gray-700 rounded-xl p-5">
            <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Adjust Stock</h3>
            <div className="space-y-3">
              <div className="flex gap-2">
                <button onClick={() => setAdjType('add')} className={`flex-1 text-xs py-1.5 rounded-lg font-medium transition ${adjType === 'add' ? 'bg-green-700/30 text-green-400 border border-green-700/40' : 'bg-gray-700 text-gray-400 border border-gray-600'}`}>
                  + Add
                </button>
                <button onClick={() => setAdjType('remove')} className={`flex-1 text-xs py-1.5 rounded-lg font-medium transition ${adjType === 'remove' ? 'bg-red-700/30 text-red-400 border border-red-700/40' : 'bg-gray-700 text-gray-400 border border-gray-600'}`}>
                  - Remove
                </button>
              </div>
              <input
                type="number"
                min={1}
                value={adjQty}
                onChange={(e) => setAdjQty(e.target.value)}
                placeholder="Quantity"
                className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600"
              />
              <input
                type="text"
                value={adjNotes}
                onChange={(e) => setAdjNotes(e.target.value)}
                placeholder="Notes (optional)"
                className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600"
              />
              <button
                onClick={handleAdjust}
                disabled={!adjQty || adjSaving}
                className="w-full bg-red-700 hover:bg-red-600 disabled:opacity-50 text-white text-sm font-medium py-2 rounded-lg transition"
              >
                {adjSaving ? 'Updating...' : 'Apply Adjustment'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
