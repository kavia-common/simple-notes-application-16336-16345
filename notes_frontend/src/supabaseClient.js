import { createClient } from '@supabase/supabase-js';

/**
 * Supabase client singleton configured via environment variables.
 * Required env variables:
 * - REACT_APP_SUPABASE_URL
 * - REACT_APP_SUPABASE_KEY
 */
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseKey = process.env.REACT_APP_SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  // Warn early to help configuration
  // eslint-disable-next-line no-console
  console.warn(
    'Supabase: Missing REACT_APP_SUPABASE_URL or REACT_APP_SUPABASE_KEY. ' +
    'Please set them in your .env file.'
  );
}

export const supabase = createClient(supabaseUrl || '', supabaseKey || '');
