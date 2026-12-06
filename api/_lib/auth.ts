import type { VercelRequest } from '@vercel/node';
import type { SupabaseClient } from '@supabase/supabase-js';

// Only the site owner may see upcoming trips or change any trip. Keep in sync with
// src/hooks/useAuth.ts and supabase/migrations/*_restrict_camping_trips.sql.
export const ADMIN_EMAIL = 'devinwagner003@gmail.com';

/** Returns true only when the request carries a valid Supabase token for the admin. */
export async function isAdminRequest(req: VercelRequest, supabase: SupabaseClient) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return false;

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser(token);
  return !error && user?.email === ADMIN_EMAIL;
}

/** Today's date as YYYY-MM-DD, for comparing against trip end_date columns. */
export function today() {
  return new Date().toISOString().slice(0, 10);
}
