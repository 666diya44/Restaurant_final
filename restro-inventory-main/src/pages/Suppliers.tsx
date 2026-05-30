import { useState } from 'react';
import { Truck, Phone, Mail, Plus, X, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { apiClient } from '../api/apiClient';

export default function Suppliers() {
  const navigate = useNavigate();
  const { suppliers, items, refreshData } = useApp();
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-gray-400 text-sm">{suppliers.length} active suppliers</p>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
        >
          <Plus size={14} />
          Add Supplier
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {suppliers.map((sup) => {
          const supItems = items.filter((i) => i.supplier_id === sup.id);
          return (
            <div key={sup.id} className="bg-gray-800 border border-gray-700 rounded-xl p-5 hover:border-gray-600 transition">
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-red-700/10 border border-red-700/20 flex items-center justify-center">
                  <Truck size={18} className="text-red-400" />
                </div>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                  sup.reliability === 'High' ? 'bg-green-900/30 text-green-400 border border-green-800/30' : 'bg-amber-900/30 text-amber-400 border border-amber-800/30'
                }`}>
                  {sup.reliability}
                </span>
              </div>

              <h3 className="text-white font-semibold text-base mb-0.5">{sup.name}</h3>
              <p className="text-gray-400 text-sm mb-3">Contact: {sup.contact_name}</p>

              <div className="space-y-1.5 mb-4">
                {sup.email && (
                  <div className="flex items-center gap-2 text-gray-400 text-xs">
                    <Mail size={12} />
                    <span className="truncate">{sup.email}</span>
                  </div>
                )}
                {sup.phone && (
                  <div className="flex items-center gap-2 text-gray-400 text-xs">
                    <Phone size={12} />
                    {sup.phone}
                  </div>
                )}
              </div>

              {sup.specialty && (
                <p className="text-gray-500 text-xs mb-3 italic">{sup.specialty}</p>
              )}

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-700">
                <div>
                  <p className="text-gray-500 text-xs">Lead Time</p>
                  <p className="text-white text-sm font-semibold">{sup.lead_time_days} days</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Items</p>
                  <p className="text-white text-sm font-semibold">{supItems.length}</p>
                </div>
              </div>

              {supItems.length > 0 && (
                <div className="mt-3 pt-3 border-t border-gray-700">
                  <p className="text-gray-500 text-xs mb-2">Supplied items</p>
                  <div className="flex flex-wrap gap-1.5">
                    {supItems.slice(0, 3).map((item) => (
                      <button
                        key={item.id}
                        onClick={() => navigate(`/items/${item.id}`)}
                        className="text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 px-2 py-0.5 rounded-full transition"
                      >
                        {item.name}
                      </button>
                    ))}
                    {supItems.length > 3 && (
                      <span className="text-xs text-gray-500 px-1">+{supItems.length - 3} more</span>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {suppliers.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Package size={40} className="text-gray-600 mb-3" />
          <p className="text-gray-400">No suppliers yet</p>
          <button onClick={() => setShowAdd(true)} className="mt-3 text-red-400 hover:underline text-sm">Add your first supplier</button>
        </div>
      )}

      {showAdd && <AddSupplierModal onClose={() => setShowAdd(false)} onSaved={() => { setShowAdd(false); refreshData(); }} />}
    </div>
  );
}

function AddSupplierModal({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({ name: '', contact_name: '', email: '', phone: '', reliability: 'High', lead_time_days: 2, specialty: '', notes: '' });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name) { setError('Name is required'); return; }
    setSaving(true);
    try {
      await apiClient.createSupplier({
        name: form.name,
        contact_name: form.contact_name || undefined,
        email: form.email || undefined,
        phone: form.phone || undefined,
        address: form.notes || undefined,
      });
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add supplier');
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <h2 className="text-white font-semibold">Add Supplier</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition"><X size={18} /></button>
        </div>
        <form onSubmit={handleSave} className="p-6 space-y-4">
          {[
            { label: 'Company Name *', field: 'name', placeholder: 'Himalayan Farms' },
            { label: 'Contact Name', field: 'contact_name', placeholder: 'Ramesh Thapa' },
            { label: 'Email', field: 'email', placeholder: 'contact@supplier.np' },
            { label: 'Phone', field: 'phone', placeholder: '+977-1-...' },
            { label: 'Specialty', field: 'specialty', placeholder: 'Fresh vegetables, spices...' },
          ].map(({ label, field, placeholder }) => (
            <div key={field}>
              <label className="text-gray-400 text-xs font-medium block mb-1">{label}</label>
              <input value={(form as Record<string, string | number>)[field] as string} onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600" placeholder={placeholder} />
            </div>
          ))}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-400 text-xs font-medium block mb-1">Reliability</label>
              <select value={form.reliability} onChange={(e) => setForm({ ...form, reliability: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600">
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
            <div>
              <label className="text-gray-400 text-xs font-medium block mb-1">Lead Time (days)</label>
              <input type="number" min={1} value={form.lead_time_days} onChange={(e) => setForm({ ...form, lead_time_days: Number(e.target.value) })}
                className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-red-600" />
            </div>
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 bg-gray-700 hover:bg-gray-600 text-gray-300 text-sm font-medium py-2.5 rounded-lg transition">Cancel</button>
            <button type="submit" disabled={saving} className="flex-1 bg-red-700 hover:bg-red-600 disabled:opacity-50 text-white text-sm font-medium py-2.5 rounded-lg transition">
              {saving ? 'Saving...' : 'Add Supplier'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
