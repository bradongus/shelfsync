
-- Add due_date + fulfilled_by metadata and enforce one pending reservation per book

ALTER TABLE public.reservations
  ADD COLUMN IF NOT EXISTS due_date date,
  ADD COLUMN IF NOT EXISTS fulfilled_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL;

-- Prevent multiple pending reservations for the same book
CREATE UNIQUE INDEX IF NOT EXISTS reservations_unique_pending_book
  ON public.reservations (book_id)
  WHERE status = 'pending';

-- Allow members to view / create / cancel their own reservations
DROP POLICY IF EXISTS "Members can view own reservations" ON public.reservations;
CREATE POLICY "Members can view own reservations" ON public.reservations
  FOR SELECT TO authenticated
  USING (member_id = auth.uid());

DROP POLICY IF EXISTS "Members can create reservations" ON public.reservations;
CREATE POLICY "Members can create reservations" ON public.reservations
  FOR INSERT TO authenticated
  WITH CHECK (member_id = auth.uid());

DROP POLICY IF EXISTS "Members can update own reservations" ON public.reservations;
CREATE POLICY "Members can update own reservations" ON public.reservations
  FOR UPDATE TO authenticated
  USING (member_id = auth.uid())
  WITH CHECK (member_id = auth.uid());

-- Allow staff to manage all reservations
DROP POLICY IF EXISTS "Staff can manage reservations" ON public.reservations;
CREATE POLICY "Staff can manage reservations" ON public.reservations
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'librarian'))
  WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'librarian'));
