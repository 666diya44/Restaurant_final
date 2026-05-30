import { Package, AlertTriangle, TrendingUp, Clock, Truck, ChefHat, ArrowRight, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatDistanceToNow } from '../lib/utils';

export default function Home() {
  const navigate = useNavigate();
  const { items, categories, suppliers, activityLog, setSelectedItemId, loading } = useApp();

  const totalValue = items.reduce((sum, i) => sum + i.stock_quantity * i.unit_cost, 0);
  const lowStockItems = items.filter((i) => i.stock_quantity <= i.reorder_level);
  const mainCourseItems = items.filter((i) => i.categories?.name === 'Main Course');
  const drinkItems = items.filter((i) => i.categories?.name === 'Drinks');
  const popularDish = mainCourseItems.sort((a, b) => b.stock_quantity - a.stock_quantity)[0];

  const activityIcon = (type: string) => {
    if (type === 'ordered') return <Truck size={13} className="text-blue-400" />;
    if (type === 'used') return <ChefHat size={13} className="text-amber-400" />;
    if (type === 'restocked') return <Package size={13} className="text-green-400" />;
    return <Package size={13} className="text-gray-400" />;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Good morning, Chef</h2>
          <p className="text-gray-400 text-sm mt-0.5">Here&apos;s what&apos;s happening in your kitchen today</p>
        </div>
        <div className="text-gray-500 text-sm">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <TrendingUp size={16} className="text-amber-400" />
            </div>
            <span className="text-gray-400 text-xs">Inventory Value</span>
          </div>
          <p className="text-white text-xl font-bold">${totalValue.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}</p>
          <p className="text-gray-500 text-xs mt-1">Updated today</p>
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center">
              <AlertTriangle size={16} className="text-red-400" />
            </div>
            <span className="text-gray-400 text-xs">Low Stock</span>
          </div>
          <p className="text-white text-xl font-bold">{lowStockItems.length}</p>
          <p className="text-red-400 text-xs mt-1 cursor-pointer hover:underline" onClick={() => navigate('/items')}>Review reorder suggestions</p>
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center">
              <ChefHat size={16} className="text-green-400" />
            </div>
            <span className="text-gray-400 text-xs">Popular Dish</span>
          </div>
          <p className="text-white text-base font-bold truncate">{popularDish?.name ?? 'Dal Bhat Set'}</p>
          <p className="text-gray-500 text-xs mt-1">Peak orders this week</p>
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <ShoppingCart size={16} className="text-blue-400" />
            </div>
            <span className="text-gray-400 text-xs">Total SKUs</span>
          </div>
          <p className="text-white text-xl font-bold">{items.length}</p>
          <p className="text-gray-500 text-xs mt-1">Across {categories.length} categories</p>
        </div>
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Course Inventory */}
        <div className="lg:col-span-2 bg-gray-800 border border-gray-700 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-700">
            <div>
              <h3 className="text-white font-semibold text-base">Main Course Inventory</h3>
              <p className="text-gray-400 text-xs mt-0.5">Manage recipes, stock levels and reorder thresholds</p>
            </div>
            <button
              onClick={() => navigate('/items')}
              className="flex items-center gap-1.5 text-red-400 text-xs font-medium hover:text-red-300 transition"
            >
              View all <ArrowRight size={12} />
            </button>
          </div>
          <div className="divide-y divide-gray-700/50">
            {mainCourseItems.slice(0, 4).map((item) => (
              <div key={item.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-750 transition group">
                <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-gray-700">
                  {item.image_url ? (
                    <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ChefHat size={20} className="text-gray-500" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-white text-sm font-medium truncate">{item.name}</p>
                    <span className={`text-xs font-semibold ml-2 ${item.stock_quantity <= item.reorder_level ? 'text-red-400' : 'text-green-400'}`}>
                      Stock: {item.stock_quantity}
                    </span>
                  </div>
                  <p className="text-gray-500 text-xs mt-0.5">SKU: {item.sku} &middot; {item.suppliers?.name ?? 'Unknown'}</p>
                  <p className="text-gray-400 text-xs mt-0.5 truncate">{item.key_ingredients}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-gray-300 text-sm font-semibold">${item.unit_cost}</span>
                  <button
                    onClick={() => navigate(`/items/${item.id}`)}
                    className="text-xs text-gray-400 border border-gray-600 px-2.5 py-1 rounded-lg hover:border-red-600 hover:text-red-400 transition opacity-0 group-hover:opacity-100"
                  >
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right col */}
        <div className="space-y-5">
          {/* Quick Filters / Categories */}
          <div className="bg-gray-800 border border-gray-700 rounded-xl p-5">
            <h3 className="text-white font-semibold text-sm mb-3">Quick Filters</h3>
            <div className="space-y-2">
              {categories.map((cat) => {
                const count = items.filter((i) => i.category_id === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    onClick={() => navigate('/items')}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition text-sm"
                  >
                    <span className="text-gray-300 font-medium">{cat.name}</span>
                    <span className="text-gray-500 text-xs bg-gray-800 px-2 py-0.5 rounded-full">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-gray-800 border border-gray-700 rounded-xl p-5">
            <h3 className="text-white font-semibold text-sm mb-3">Recent Activity</h3>
            <div className="space-y-3">
              {activityLog.slice(0, 5).map((log) => (
                <div key={log.id} className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                    {activityIcon(log.action_type)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-gray-300 text-xs font-medium">{log.action_type.charAt(0).toUpperCase() + log.action_type.slice(1)}: {log.item_name}</p>
                    <p className="text-gray-500 text-xs">{log.location} &middot; {formatDistanceToNow(log.created_at)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Drinks section */}
      <div className="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-700">
          <div>
            <h3 className="text-white font-semibold text-base">Drinks & Beverages</h3>
            <p className="text-gray-400 text-xs mt-0.5">Track chai, lassi, tongba and other traditional drinks</p>
          </div>
          <span className="text-gray-500 text-xs">Last updated: {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 divide-x divide-gray-700/50">
          {drinkItems.slice(0, 4).map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(`/items/${item.id}`)}
              className="flex flex-col gap-2 p-4 hover:bg-gray-750 transition text-left group"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-700 flex-shrink-0">
                  {item.image_url ? (
                    <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Package size={16} className="text-gray-500" />
                    </div>
                  )}
                </div>
                <span className={`text-xs font-bold ${item.stock_quantity <= item.reorder_level ? 'text-red-400' : 'text-green-400'}`}>
                  Stock: {item.stock_quantity}
                </span>
              </div>
              <div>
                <p className="text-white text-sm font-medium group-hover:text-red-400 transition">{item.name}</p>
                <p className="text-gray-500 text-xs">{item.suppliers?.name} &middot; {item.sku}</p>
                <p className="text-gray-400 text-xs mt-0.5">${item.unit_cost} / {item.unit}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Supplier Highlights */}
      <div className="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-700">
          <h3 className="text-white font-semibold text-base">Supplier Highlights</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
          {suppliers.slice(0, 3).map((sup) => (
            <div key={sup.id} className="bg-gray-700/40 border border-gray-700 rounded-xl p-4 hover:border-gray-600 transition">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-red-700/20 border border-red-700/30 flex items-center justify-center flex-shrink-0">
                  <Truck size={16} className="text-red-400" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{sup.name}</p>
                  <p className="text-gray-400 text-xs">Lead: {sup.contact_name}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${sup.reliability === 'High' ? 'bg-green-900/30 text-green-400' : 'bg-amber-900/30 text-amber-400'}`}>
                  {sup.reliability} reliability
                </span>
                <span>{sup.lead_time_days}d lead time</span>
              </div>
              <p className="text-gray-400 text-xs mt-2">{sup.specialty}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
