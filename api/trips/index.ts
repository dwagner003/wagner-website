import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';
import { isAdminRequest, today } from '../_lib/auth.js';

const supabase = createClient(
  process.env.VITE_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'GET') {
    const { status } = req.query;
    let query = supabase.from('camping_trips').select('*').order('start_date', { ascending: true });
    if (typeof status === 'string') {
      query = query.eq('status', status);
    }
    // The service-role key bypasses RLS, so hide trips that haven't ended yet from
    // everyone but the admin: published dates would reveal when the house is empty.
    if (!(await isAdminRequest(req, supabase))) {
      query = query.lt('end_date', today());
    }
    const { data, error } = await query;
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json(data);
  }

  if (req.method === 'POST') {
    if (!(await isAdminRequest(req, supabase))) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { data, error } = await supabase
      .from('camping_trips')
      .insert([req.body])
      .select()
      .single();
    if (error) return res.status(500).json({ error: error.message });
    return res.status(201).json(data);
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
