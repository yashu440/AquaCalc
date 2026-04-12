import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Calculation {
  id: string;
  type: 'alkalinity' | 'salinity';
  inputs: Record<string, number>;
  result: number;
  unit: string;
  created_at: string;
}
