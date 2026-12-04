import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export interface UseTableState<T = any> {
  data: T[];
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
}

export function useTable<T = any>(table: string, select = '*'): UseTableState<T> {
  const [state, setState] = useState<{ data: T[]; loading: boolean; error: string | null }>({
    data: [],
    loading: true,
    error: null,
  });

  const load = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true }));
    try {
      let query = supabase.from(table).select(select);
      
      // Attempt ordering if supported
      if (typeof query.order === 'function') {
        try {
          query = query.order('display_order', { ascending: true });
        } catch {}
      }

      const res: any = await query;
      const { data, error } = res || {};
      
      if (error) {
        setState({ data: [], loading: false, error: error.message || 'Error fetching data' });
      } else {
        setState({ data: (data as T[]) || [], loading: false, error: null });
      }
    } catch (err: any) {
      setState({ data: [], loading: false, error: err?.message || 'Unexpected error' });
    }
  }, [table, select]);

  useEffect(() => {
    load();

    const handleDataChange = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (!customEvent.detail || customEvent.detail.table === table || customEvent.detail.table === 'all') {
        load();
      }
    };

    window.addEventListener('portfolio_data_changed', handleDataChange);
    window.addEventListener('storage', handleDataChange);

    return () => {
      window.removeEventListener('portfolio_data_changed', handleDataChange);
      window.removeEventListener('storage', handleDataChange);
    };
  }, [load, table]);

  return { ...state, reload: load };
}
