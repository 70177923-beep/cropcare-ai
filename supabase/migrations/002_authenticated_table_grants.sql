-- CropCare AI - Additive Authenticated Table Privileges
-- Safe to run on existing databases without dropping tables or deleting data.
-- Keeps Row Level Security (RLS) strictly enabled on all tables.

grant usage on schema public to authenticated;

grant select, insert, update on table public.profiles to authenticated;
grant select, insert, update, delete on table public.scans to authenticated;
grant select, insert, update, delete on table public.chat_sessions to authenticated;
grant select, insert, delete on table public.chat_messages to authenticated;
