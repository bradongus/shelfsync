
ALTER TABLE public.issues ADD CONSTRAINT issues_member_id_fkey FOREIGN KEY (member_id) REFERENCES public.profiles(id) ON DELETE CASCADE;
ALTER TABLE public.issues ADD CONSTRAINT issues_issued_by_fkey FOREIGN KEY (issued_by) REFERENCES public.profiles(id) ON DELETE CASCADE;
ALTER TABLE public.reservations ADD CONSTRAINT reservations_member_id_fkey FOREIGN KEY (member_id) REFERENCES public.profiles(id) ON DELETE CASCADE;
ALTER TABLE public.activity_logs ADD CONSTRAINT activity_logs_performed_by_fkey FOREIGN KEY (performed_by) REFERENCES public.profiles(id) ON DELETE CASCADE;
