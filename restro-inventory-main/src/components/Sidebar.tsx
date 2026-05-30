import { LayoutDashboard, Package, MapPin, Truck, Home, LogOut, ChefHat, BarChart2 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const navItems: { label: string; path: string; icon: React.ReactNode }[] = [
  { label: 'Home', path: '/', icon: <Home size={18} /> },
  { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
  { label: 'Inventory', path: '/items', icon: <Package size={18} /> },
  { label: 'Locations', path: '/locations', icon: <MapPin size={18} /> },
  { label: 'Suppliers', path: '/suppliers', icon: <Truck size={18} /> },
];

export default function Sidebar() {
  const location = useLocation();

  async function handleLogout() {
    await supabase.auth.signOut();
  }

  return (
    <aside className="w-60 min-h-screen bg-gray-950 border-r border-gray-800 flex flex-col">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-red-700 flex items-center justify-center">
            <ChefHat size={18} className="text-white" />
          </div>
          <div>
            <div className="text-white font-bold text-sm leading-tight">Himalayan</div>
            <div className="text-red-400 text-xs font-medium">Pantry</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider px-3 mb-3">Navigation</p>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path === '/items' && location.pathname.startsWith('/items'));
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-red-700/20 text-red-400 border border-red-700/30'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}

        <div className="pt-4">
          <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider px-3 mb-3">Reports</p>
          <Link
            to="/dashboard"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-gray-800 transition-all"
          >
            <BarChart2 size={18} />
            Analytics
          </Link>
        </div>
      </nav>

      {/* User + Logout */}
      <div className="px-3 py-4 border-t border-gray-800">
        <div className="px-3 mb-3">
          <p className="text-gray-300 text-xs font-medium truncate">staff@himalayan.com</p>
          <p className="text-gray-500 text-xs">Restaurant Staff</p>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-700/10 transition-all"
        >
          <LogOut size={18} />
          Sign out
        </button>
      </div>
    </aside>
  );
}
