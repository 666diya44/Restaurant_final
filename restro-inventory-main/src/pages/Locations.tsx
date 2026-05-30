import { useState } from 'react';
import { MapPin, Package, Thermometer, FlameKindling, Wine, Archive, Plus, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { supabase } from '../lib/supabase';
import { formatCurrency } from '../lib/utils';

const locationTypeIcons: Record<string, React.ReactNode> = {
  kitchen: <FlameKindling size={18} className="text-amber-400" />,
  bar: <Wine size={18} className="text-blue-400" />,
  cold_storage: <Thermometer size={18} className="text-cyan-400" />,
  storage: <Archive size={18} className="text-gray-400" />,
};

const locationTypeBg: Record<string, string> = {
  kitchen: 'bg-amber-500/10',
  bar: 'bg-blue-500/10',
  cold_storage: 'bg-cyan-500/10',
  storage: 'bg-gray-700',
};

export default function Locations() {
  const navigate = useNavigate();
  const { locations, items, refreshData } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

  const loc = selectedLocation ? locations.find((l) => l.id === selectedLocation) : null;
  const locItems = selectedLocation ? items.filter((i) => i.location_id === selectedLocation) : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-gray-400 text-sm">{locations.length} storage locations</p>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
        >
          <Plus size={14} />
          Add Location
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {locations.map((location) => {
          const locItemList = items.filter((i) => i.location_id === location.id);
          const locValue = locItemList.reduce((s, i) => s + i.stock_quantity * i.unit_cost, 0);
          const lowCount = locItemList.filter((i) => i.stock_quantity <= i.reorder_level).length;

          return (
            <button
              key={location.id}
              onClick={() => setSelectedLocation(location.id === selectedLocation ? null : location.id)}
              className={`text-left bg-gray-800 border rounded-xl p-5 hover:border-red-700/50 transition-all ${selectedLocation === location.id ? 'border-red-700/50 ring-1 ring-red-700/30' : 'border-gray-700'}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-11 h-11 rounded-xl ${locationTypeBg[location.type] ?? 'bg-gray-700'} flex items-center justify-center`}>
                  {locationTypeIcons[location.type] ?? <MapPin size={18} className="text-gray-400" />}
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  location.type === 'kitchen' ? 'bg-amber-900/30 text-amber-400' :
                  location.type === 'bar' ? 'bg-blue-900/30 text-blue-400' :
                  location.type === 'cold_storage' ? 'bg-cyan-900/30 text-cyan-400' :
                  'bg-gray-700 text-gray-400'
                }`}>
                  {location.type.replace('_', ' ')}
                </span>
              </div>
              <h3 className="text-white font-semibold text-base mb-1">{location.name}</h3>
              <p className="text-gray-400 text-xs mb-1">{location.address}</p>
              {location.description && (
                <p className="text-gray-500 text-xs mb-3">{location.description}</p>
              )}
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-700">
                <div>
                  <p className="text-gray-500 text-xs">Items</p>
                  <p className="text-white font-semibold text-sm">{locItemList.length}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Value</p>
                  <p className="text-amber-400 font-semibold text-sm">{formatCurrency(locValue)}</p>
                </div>
                {lowCount > 0 && (
                  <div className="col-span-2">
                    <span className="text-xs text-red-400 font-medium">{lowCount} item(s) low stock</span>
                  </div>
                )}
                {location.capacity > 0 && (
                  <div className="col-span-2">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Capacity</span>
                      <span>{locItemList.length}/{location.capacity}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-1.5">
                      <div className="h-1.5 rounded-full bg-red-600 transition-all"
                        style={{ width: `${Math.min(100, (locItemList.length / location.capacity) * 100)}%` }}></div>
                    </div>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Location items panel */}
      {loc && (
        <div className="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-700">
            <div className="flex items-center gap-2">
              {locationTypeIcons[loc.type] ?? <MapPin size={16} className="text-gray-400" />}
              <h3 className="text-white font-semibold">{loc.name} — Items</h3>
              <span className="text-gray-500 text-xs">({locItems.length})</span>
            </div>
            <button onClick={() => setSelectedLocation(null)} className="text-gray-400 hover:text-white transition">
              <X size={16} />
            </button>
          </div>
          {locItems.length === 0 ? (
            <div className="px-5 py-10 text-center">
              <Package size={32} className="text-gray-600 mx-auto mb-2" />
              <p className="text-gray-500 text-sm">No items in this location</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left px-5 py-3 text-gray-400 font-medium text-xs uppercase">Item</th>
                    <th className="text-left px-5 py-3 text-gray-400 font-medium text-xs uppercase">SKU</th>
                    <th className="text-left px-5 py-3 text-gray-400 font-medium text-xs uppercase">Category</th>
                    <th className="text-left px-5 py-3 text-gray-400 font-medium text-xs uppercase">Stock</th>
                    <th className="text-left px-5 py-3 text-gray-400 font-medium text-xs uppercase">Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700/50">
                  {locItems.map((item) => {
                    const isLow = item.stock_quantity <= item.reorder_level;
                    return (
                      <tr key={item.id} className="hover:bg-gray-750 transition cursor-pointer"
                        onClick={() => navigate(`/items/${item.id}`)}>
                        <td className="px-5 py-3 text-gray-200 font-medium">{item.name}</td>
                        <td className="px-5 py-3 text-gray-400 font-mono text-xs">{item.sku}</td>
                        <td className="px-5 py-3">
                          <span className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full">{item.categories?.name ?? '—'}</span>
                        </td>
                        <td className="px-5 py-3">
                          <span className={`text-sm font-semibold ${isLow ? 'text-red-400' : 'text-green-400'}`}>
                            {item.stock_quantity} {item.unit}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-amber-400 font-medium">
                          {formatCurrency(item.stock_quantity * item.unit_cost)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {showAdd && <AddLocationModal onClose={() => setShowAdd(false)} onSaved={() => { setShowAdd(false); refreshData(); }} />}
    </div>
  );
}

function AddLocationModal({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({ name: '', address: '', type: 'storage', description: '', capacity: 0 });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name) { setError('Name is required'); return; }
    setSaving(true);
    const { error: err } = await supabase.from('locations').insert([form]);
    if (err) { setError(err.message); setSaving(false); return; }
    onSaved();
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-md">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <h2 className="text-white font-semibold">Add Location</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition"><X size={18} /></button>
        </div>
        <form onSubmit={handleSave} className="p-6 space-y-4">
          <div>
            <label className="text-gray-400 text-xs font-medium block mb-1">Location Name *</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600" placeholder="e.g. Main Kitchen" />
          </div>
          <div>
            <label className="text-gray-400 text-xs font-medium block mb-1">Address / Floor</label>
            <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600" placeholder="Ground Floor" />
          </div>
          <div>
            <label className="text-gray-400 text-xs font-medium block mb-1">Type</label>
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600">
              <option value="kitchen">Kitchen</option>
              <option value="bar">Bar</option>
              <option value="cold_storage">Cold Storage</option>
              <option value="storage">Storage</option>
            </select>
          </div>
          <div>
            <label className="text-gray-400 text-xs font-medium block mb-1">Capacity (items)</label>
            <input type="number" min={0} value={form.capacity} onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })}
              className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600" />
          </div>
          <div>
            <label className="text-gray-400 text-xs font-medium block mb-1">Description</label>
            <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600" placeholder="Optional notes..." />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 bg-gray-700 hover:bg-gray-600 text-gray-300 text-sm font-medium py-2.5 rounded-lg transition">Cancel</button>
            <button type="submit" disabled={saving} className="flex-1 bg-red-700 hover:bg-red-600 disabled:opacity-50 text-white text-sm font-medium py-2.5 rounded-lg transition">
              {saving ? 'Saving...' : 'Add Location'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
