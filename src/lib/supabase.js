import { createClient } from '@supabase/supabase-js';

// Retrieve Vite environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY || '';

/**
 * Checks whether Supabase has been properly configured with live project credentials
 * rather than the initial template placeholder strings.
 */
export const isSupabaseConfigured = () => {
  return Boolean(
    supabaseUrl &&
    supabaseKey &&
    supabaseUrl.startsWith('https://') &&
    !supabaseUrl.includes('your-project-id') &&
    !supabaseKey.includes('your-publishable-key')
  );
};

// Create and export the reusable Supabase client instance.
// If valid keys are not yet provided in .env.local, a dummy fallback client is safely instantiated
// to prevent runtime crashes, while service methods fall back to offline local storage.
export const supabase = isSupabaseConfigured()
  ? createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    })
  : createClient('https://placeholder-project.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.placeholder-anon-key', {
      auth: {
        persistSession: false,
        autoRefreshToken: false
      }
    });

export default supabase;
