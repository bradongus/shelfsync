-- Allow 'reserved' status for books
ALTER TABLE books
DROP CONSTRAINT books_status_check;

ALTER TABLE books
ADD CONSTRAINT books_status_check CHECK (status IN ('available', 'issued', 'overdue', 'reserved'));

-- Allow members to update book status to 'reserved' for reservations
CREATE POLICY "Members can update book status to reserved" ON public.books FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'member')) WITH CHECK (public.has_role(auth.uid(), 'member') AND status = 'reserved');
