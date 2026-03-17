
-- Drop overly permissive insert policies
DROP POLICY "Service role can insert profiles" ON public.profiles;
DROP POLICY "Service role can insert roles" ON public.user_roles;

-- The trigger runs as SECURITY DEFINER so it bypasses RLS.
-- No permissive insert policy needed.
