import { Search, Bell, Plus } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const pageTitles: Record<string, string> = {
  '/': 'Home',
  '/dashboard': 'Dashboard',
  '/items': 'Inventory Items',
  '/locations': 'Locations',
  '/suppliers': 'Suppliers',
};

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const title = pageTitles[location.pathname] ?? 'Himalayan Pantry';

  return (
    <header className="h-14 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <h1 className="text-white font-semibold text-base">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden md:flex items-center">
          <Search size={14} className="absolute left-3 text-gray-500" />
          <input
            type="text"
            placeholder="Search items, SKUs..."
            className="bg-gray-800 border border-gray-700 text-gray-300 text-sm pl-9 pr-4 py-1.5 rounded-lg w-56 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600/30 placeholder-gray-600 transition"
          />
        </div>

        <button className="relative text-gray-400 hover:text-white transition p-2 rounded-lg hover:bg-gray-800">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
        </button>

        <button
          onClick={() => navigate('/items')}
          className="flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition"
        >
          <Plus size={15} />
          Add Item
        </button>
      </div>
    </header>
  );
}
