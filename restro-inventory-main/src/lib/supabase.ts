import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://localhost:5173";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "xuy";


export const supabase = createClient(supabaseUrl, supabaseAnonKey);
