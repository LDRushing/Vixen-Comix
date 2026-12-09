-- Vixen Comix: a tiny public function an uptime monitor can call.
-- UptimeRobot requests /rest/v1/rpc/keep_alive every few minutes. The request runs a
-- query on the database, which counts as activity so the free Supabase project is not
-- paused for inactivity. It reads no tables and returns only the number 1.
-- Paste this whole file into the Supabase SQL editor and run it once. Safe to run again.
create or replace function public.keep_alive()
returns integer
language sql
stable
as $$ select 1 $$;
revoke all on function public.keep_alive() from public;
grant execute on function public.keep_alive() to anon, authenticated;
