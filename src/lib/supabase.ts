import { createClient } from '@supabase/supabase-js';
import { INITIAL_MOCK_DATA } from './mockData';

// Supabase environment keys (configured via .env or VITE_SUPABASE_*)
const SUPABASE_URL = (import.meta.env?.VITE_SUPABASE_URL || '').trim();
const SUPABASE_ANON_KEY = (import.meta.env?.VITE_SUPABASE_ANON_KEY || '').trim();

// True if Supabase credentials have been configured
export const isSupabaseConfigured = Boolean(
  SUPABASE_URL && 
  SUPABASE_ANON_KEY && 
  !SUPABASE_URL.includes('your-project') &&
  !SUPABASE_ANON_KEY.includes('your-anon-key')
);

// Real Supabase Client instance (active when URL & Key are provided)
export const realSupabase = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

// Local fallback database storage engine
const LOCAL_STORAGE_KEY_PREFIX = 'rasel_portfolio_v8_';
const DATA_VERSION_KEY = 'rasel_portfolio_v8_version';
const CURRENT_DATA_VERSION = 'v9_rasel_portfolio_updated_linkedin';

// Event dispatched when table data changes locally
export const NOTIFY_DATA_CHANGED_EVENT = 'portfolio_data_changed';

export function notifyDataChange(table: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(NOTIFY_DATA_CHANGED_EVENT, { detail: { table } }));
  }
}

export function getLocalData(table: string): any[] {
  try {
    const version = localStorage.getItem(DATA_VERSION_KEY);
    if (version !== CURRENT_DATA_VERSION) {
      Object.keys(INITIAL_MOCK_DATA).forEach((key) => {
        localStorage.removeItem(LOCAL_STORAGE_KEY_PREFIX + key);
      });
      localStorage.setItem(DATA_VERSION_KEY, CURRENT_DATA_VERSION);
    } else {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY_PREFIX + table);
      if (raw) {
        return JSON.parse(raw);
      }
    }
  } catch (err) {
    console.warn('Failed reading from localStorage', err);
  }

  const defaults = INITIAL_MOCK_DATA[table] || [];
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY_PREFIX + table, JSON.stringify(defaults));
  } catch {}
  return JSON.parse(JSON.stringify(defaults));
}

export function setLocalData(table: string, items: any[]): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY_PREFIX + table, JSON.stringify(items));
    notifyDataChange(table);
  } catch (err) {
    console.warn('Failed writing to localStorage', err);
  }
}

export function exportPortfolioBackup(): string {
  const backup: Record<string, any[]> = {};
  Object.keys(INITIAL_MOCK_DATA).forEach((table) => {
    backup[table] = getLocalData(table);
  });
  return JSON.stringify(backup, null, 2);
}

export function importPortfolioBackup(jsonString: string): boolean {
  try {
    const parsed = JSON.parse(jsonString);
    if (typeof parsed !== 'object' || !parsed) return false;
    Object.entries(parsed).forEach(([table, items]) => {
      if (Array.isArray(items)) {
        localStorage.setItem(LOCAL_STORAGE_KEY_PREFIX + table, JSON.stringify(items));
      }
    });
    notifyDataChange('all');
    return true;
  } catch (err) {
    console.error('Failed importing backup', err);
    return false;
  }
}

export function resetPortfolioToDefaults(): void {
  try {
    Object.entries(INITIAL_MOCK_DATA).forEach(([table, items]) => {
      localStorage.setItem(LOCAL_STORAGE_KEY_PREFIX + table, JSON.stringify(items));
    });
    notifyDataChange('all');
  } catch (err) {
    console.error('Failed resetting data', err);
  }
}

// Local Database Client fallback for querying data when not yet connected to Supabase cloud
export const localDbClient = {
  from(table: string) {
    return {
      select(columns = '*') {
        const items = getLocalData(table);
        const queryObj: any = {
          order(field: string, opts?: { ascending?: boolean }) {
            const asc = opts?.ascending !== false;
            items.sort((a, b) => {
              const valA = a[field] ?? 0;
              const valB = b[field] ?? 0;
              return asc ? (valA > valB ? 1 : -1) : (valA < valB ? 1 : -1);
            });
            return queryObj;
          },
          eq(field: string, val: any) {
            const filtered = items.filter((item) => item[field] === val);
            return {
              ...queryObj,
              async maybeSingle() {
                return { data: filtered[0] || null, error: null };
              },
              async then(resolve: any) {
                return resolve({ data: filtered, error: null });
              }
            };
          },
          async maybeSingle() {
            return { data: items[0] || null, error: null };
          },
          async then(resolve: any) {
            return resolve({ data: items, error: null });
          }
        };
        return queryObj;
      },

      async insert(body: any) {
        const items = getLocalData(table);
        const newRecord = {
          id: body.id || `${table}-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          ...body
        };
        items.unshift(newRecord);
        setLocalData(table, items);
        return { data: newRecord, error: null };
      },

      update(body: any) {
        return {
          async eq(field: string, val: any) {
            const items = getLocalData(table);
            const index = items.findIndex((item) => item[field] === val);
            if (index !== -1) {
              items[index] = {
                ...items[index],
                ...body,
                updated_at: new Date().toISOString()
              };
              setLocalData(table, items);
              return { data: items[index], error: null };
            }
            return { data: null, error: { message: 'Record not found' } };
          }
        };
      },

      delete() {
        return {
          async eq(field: string, val: any) {
            const items = getLocalData(table);
            const filtered = items.filter((item) => item[field] !== val);
            setLocalData(table, filtered);
            return { data: null, error: null };
          }
        };
      }
    };
  },

  storage: {
    from(bucket: string) {
      return {
        async upload(path: string, file: File) {
          return new Promise<{ error: null }>((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => {
              try {
                localStorage.setItem(`storage_${bucket}_${path}`, reader.result as string);
              } catch {}
              resolve({ error: null });
            };
            reader.readAsDataURL(file);
          });
        },
        getPublicUrl(path: string) {
          const stored = localStorage.getItem(`storage_${bucket}_${path}`);
          return { data: { publicUrl: stored || '' } };
        }
      };
    }
  }
};

// Unified client export: Uses real Supabase when credentials exist, otherwise seamless fallback
export const supabase = realSupabase || (localDbClient as any);

/**
 * Universal file upload utility
 * In connected Supabase mode, uploads to 'media' bucket.
 * In local mode, reads file as data URL.
 */
export async function upload(file: File, bucket = 'media'): Promise<string> {
  if (isSupabaseConfigured && realSupabase) {
    const ext = file.name.split('.').pop() || 'file';
    const filePath = `${Date.now()}_${Math.random().toString(36).substring(2, 7)}.${ext}`;
    const { error } = await realSupabase.storage.from(bucket).upload(filePath, file);
    if (!error) {
      const { data } = realSupabase.storage.from(bucket).getPublicUrl(filePath);
      if (data?.publicUrl) return data.publicUrl;
    }
  }

  // Local fallback
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read file as data URL'));
      }
    };
    reader.onerror = () => reject(reader.error || new Error('File read error'));
    reader.readAsDataURL(file);
  });
}
