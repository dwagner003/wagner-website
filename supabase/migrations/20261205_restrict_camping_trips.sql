-- Lock down camping_trips. Run once in the Supabase dashboard (SQL Editor).
--
-- Before: anyone could read every trip (including upcoming dates, which reveal when
-- you're away from home), and the original setup let ANY signed-in Google account
-- insert, update or delete trips.
-- After: the public sees only trips that have already ended; only the admin can see
-- upcoming trips or change anything.

ALTER TABLE camping_trips ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read" ON camping_trips;
DROP POLICY IF EXISTS "Admin insert" ON camping_trips;
DROP POLICY IF EXISTS "Admin update" ON camping_trips;
DROP POLICY IF EXISTS "Admin delete" ON camping_trips;

CREATE POLICY "Public read past trips" ON camping_trips
  FOR SELECT USING (end_date < current_date);

CREATE POLICY "Admin read all" ON camping_trips
  FOR SELECT TO authenticated
  USING ((auth.jwt() ->> 'email') = 'devinwagner003@gmail.com');

CREATE POLICY "Admin insert" ON camping_trips
  FOR INSERT TO authenticated
  WITH CHECK ((auth.jwt() ->> 'email') = 'devinwagner003@gmail.com');

CREATE POLICY "Admin update" ON camping_trips
  FOR UPDATE TO authenticated
  USING ((auth.jwt() ->> 'email') = 'devinwagner003@gmail.com')
  WITH CHECK ((auth.jwt() ->> 'email') = 'devinwagner003@gmail.com');

CREATE POLICY "Admin delete" ON camping_trips
  FOR DELETE TO authenticated
  USING ((auth.jwt() ->> 'email') = 'devinwagner003@gmail.com');
