import { TrendingUp, AlertTriangle, Package, Truck, ChefHat, BarChart2, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../lib/utils';

function MiniBar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="w-full bg-gray-700 rounded-full h-1.5 mt-1">
      <div className={`h-1.5 rounded-full ${color}`} style={{ width: `${pct}%` }}></div>
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { items, categories, suppliers, activityLog } = useApp();

  const totalValue = items.reduce((s, i) => s + i.stock_quantity * i.unit_cost, 0);
  const lowStock = items.filter((i) => i.stock_quantity <= i.reorder_level);
  const totalSKUs = items.length;
  const activeSuppliers = suppliers.length;

  const categoryStats = categories.map((cat) => {
    const catItems = items.filter((i) => i.category_id === cat.id);
    const value = catItems.reduce((s, i) => s + i.stock_quantity * i.unit_cost, 0);
    return { ...cat, count: catItems.length, value };
  }).sort((a, b) => b.value - a.value);

  const maxCatValue = Math.max(...categoryStats.map((c) => c.value), 1);

  const topLowStock = items
    .filter((i) => i.stock_quantity <= i.reorder_level)
    .sort((a, b) => a.stock_quantity - b.stock_quantity)
    .slice(0, 6);

  const topValueItems = [...items]
    .sort((a, b) => (b.stock_quantity * b.unit_cost) - (a.stock_quantity * a.unit_cost))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Total Inventory Value',
            value: formatCurrency(totalValue),
            sub: `${totalSKUs} total items`,
            icon: <TrendingUp size={18} className="text-amber-400" />,
            bg: 'bg-amber-500/10',
            trend: '+4.2%',
            up: true,
          },
          {
            label: 'Low Stock Alerts',
            value: lowStock.length.toString(),
            sub: 'Need reordering',
            icon: <AlertTriangle size={18} className="text-red-400" />,
            bg: 'bg-red-500/10',
            trend: lowStock.length > 3 ? 'Critical' : 'Manageable',
            up: false,
          },
          {
            label: 'Total SKUs',
            value: totalSKUs.toString(),
            sub: `${categories.length} categories`,
            icon: <Package size={18} className="text-blue-400" />,
            bg: 'bg-blue-500/10',
            trend: '+2 this week',
            up: true,
          },
          {
            label: 'Active Suppliers',
            value: activeSuppliers.toString(),
            sub: 'Across all categories',
            icon: <Truck size={18} className="text-green-400" />,
            bg: 'bg-green-500/10',
            trend: 'All active',
            up: true,
          },
        ].map((card) => (
          <div key={card.label} className="bg-gray-800 border border-gray-700 rounded-xl p-5">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg ${card.bg} flex items-center justify-center`}>
                {card.icon}
              </div>
              <span className={`text-xs font-medium flex items-center gap-0.5 ${card.up ? 'text-green-400' : 'text-red-400'}`}>
                {card.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {card.trend}
              </span>
            </div>
            <p className="text-2xl font-bold text-white">{card.value}</p>
            <p className="text-gray-400 text-xs mt-0.5">{card.label}</p>
            <p className="text-gray-500 text-xs mt-0.5">{card.sub}</p>
          </div>
        ))}
      </div>

      {/* Mid row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Category breakdown */}
        <div className="lg:col-span-2 bg-gray-800 border border-gray-700 rounded-xl p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-white font-semibold">Inventory by Category</h3>
            <BarChart2 size={16} className="text-gray-400" />
          </div>
          <div className="space-y-4">
            {categoryStats.map((cat) => (
              <div key={cat.id}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                    <span className="text-gray-300 font-medium">{cat.name}</span>
                    <span className="text-gray-500 text-xs">({cat.count} items)</span>
                  </div>
                  <span className="text-gray-300 font-semibold">{formatCurrency(cat.value)}</span>
                </div>
                <MiniBar value={cat.value} max={maxCatValue} color="bg-red-600" />
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-5">
          <h3 className="text-white font-semibold mb-4">Activity Feed</h3>
          <div className="space-y-3">
            {activityLog.slice(0, 8).map((log) => {
              const colors: Record<string, string> = {
                ordered: 'text-blue-400 bg-blue-900/30',
                used: 'text-amber-400 bg-amber-900/30',
                restocked: 'text-green-400 bg-green-900/30',
                adjusted: 'text-gray-400 bg-gray-700',
              };
              return (
                <div key={log.id} className="flex items-start gap-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 mt-0.5 ${colors[log.action_type]}`}>
                    {log.action_type}
                  </span>
                  <div className="min-w-0">
                    <p className="text-gray-300 text-xs font-medium truncate">{log.item_name}</p>
                    <p className="text-gray-500 text-xs">Qty: {log.quantity} &middot; {log.location}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Low stock table */}
        <div className="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-700">
            <div className="flex items-center gap-2">
              <AlertTriangle size={15} className="text-red-400" />
              <h3 className="text-white font-semibold text-sm">Low Stock Items</h3>
            </div>
            <button onClick={() => navigate('/items')} className="text-red-400 text-xs hover:underline">
              View all
            </button>
          </div>
          {topLowStock.length === 0 ? (
            <div className="px-5 py-8 text-center text-gray-500 text-sm">All items are well stocked</div>
          ) : (
            <div className="divide-y divide-gray-700/50">
              {topLowStock.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(`/items/${item.id}`)}
                  className="w-full flex items-center justify-between px-5 py-3 hover:bg-gray-750 transition text-left group"
                >
                  <div>
                    <p className="text-gray-200 text-sm font-medium group-hover:text-red-400 transition">{item.name}</p>
                    <p className="text-gray-500 text-xs">{item.sku} &middot; {item.categories?.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-red-400 text-sm font-bold">{item.stock_quantity} / {item.reorder_level}</p>
                    <p className="text-gray-500 text-xs">current / reorder</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Top value items */}
        <div className="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-700">
            <div className="flex items-center gap-2">
              <ChefHat size={15} className="text-amber-400" />
              <h3 className="text-white font-semibold text-sm">Top Value Items</h3>
            </div>
          </div>
          <div className="divide-y divide-gray-700/50">
            {topValueItems.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => navigate(`/items/${item.id}`)}
                className="w-full flex items-center gap-4 px-5 py-3 hover:bg-gray-750 transition text-left group"
              >
                <span className="text-gray-600 font-bold text-sm w-4">{idx + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-200 text-sm font-medium group-hover:text-amber-400 transition truncate">{item.name}</p>
                  <p className="text-gray-500 text-xs">{item.categories?.name} &middot; {item.stock_quantity} {item.unit}</p>
                </div>
                <p className="text-amber-400 text-sm font-bold flex-shrink-0">{formatCurrency(item.stock_quantity * item.unit_cost)}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Supplier overview */}
      <div className="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-700">
          <h3 className="text-white font-semibold">Supplier Overview</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left text-gray-400 font-medium px-5 py-3">Supplier</th>
                <th className="text-left text-gray-400 font-medium px-5 py-3">Contact</th>
                <th className="text-left text-gray-400 font-medium px-5 py-3">Specialty</th>
                <th className="text-left text-gray-400 font-medium px-5 py-3">Reliability</th>
                <th className="text-left text-gray-400 font-medium px-5 py-3">Lead Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700/50">
              {suppliers.map((sup) => (
                <tr key={sup.id} className="hover:bg-gray-750 transition">
                  <td className="px-5 py-3 text-gray-200 font-medium">{sup.name}</td>
                  <td className="px-5 py-3 text-gray-400">{sup.contact_name}</td>
                  <td className="px-5 py-3 text-gray-400 text-xs">{sup.specialty}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sup.reliability === 'High' ? 'bg-green-900/30 text-green-400' : 'bg-amber-900/30 text-amber-400'}`}>
                      {sup.reliability}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-gray-400">{sup.lead_time_days} days</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
