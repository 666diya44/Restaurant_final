import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { apiClient } from '../api/apiClient';
import type { InventoryItem, Category, Location, Supplier, ActivityLog } from '../types';

interface AppContextType {
  selectedItemId: string | null;
  setSelectedItemId: (id: string | null) => void;
  items: InventoryItem[];
  categories: Category[];
  locations: Location[];
  suppliers: Supplier[];
  activityLog: ActivityLog[];
  loading: boolean;
  refreshData: () => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (v: boolean) => void;
  userEmail: string;
  setUserEmail: (e: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [activityLog, setActivityLog] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setIsAuthenticated(true);
        setUserEmail(session.user.email ?? '');
      }
    });

    supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        setIsAuthenticated(true);
        setUserEmail(session.user.email ?? '');
      } else {
        setIsAuthenticated(false);
        setUserEmail('');
      }
    });
  }, []);

  // Load data whenever authentication state changes to true
  // This handles both Supabase auth and the dummy login
  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  async function loadData() {
    setLoading(true);
    try {
      // Load categories and suppliers first (items adapter needs them)
      const [cats, supps] = await Promise.all([
        apiClient.getCategories(),
        apiClient.getSuppliers(),
      ]);
      setCategories(cats);
      setSuppliers(supps);

      // Load items (needs cats + supps for adapter context)
      const fetchedItems = await apiClient.getItems(cats, supps);
      setItems(fetchedItems);

      // Load transactions (needs items for item_name lookup)
      const acts = await apiClient.getTransactions(fetchedItems);
      setActivityLog(acts);

      // No locations endpoint in backend
      setLocations([]);
    } catch (err) {
      console.error('Failed to load data from API:', err);
    }
    setLoading(false);
  }

  return (
    <AppContext.Provider value={{
      selectedItemId, setSelectedItemId,
      items, categories, locations, suppliers, activityLog,
      loading, refreshData: loadData,
      isAuthenticated, setIsAuthenticated,
      userEmail, setUserEmail,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
