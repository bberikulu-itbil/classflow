-- Song clips for Jeopardy «Әнді тап»: a public bucket (the game carries the plain URL), staff write only under their own school's folder (as cf-media in 014).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('cf-audio', 'cf-audio', true, 10485760, array['audio/mpeg', 'audio/mp4', 'audio/x-m4a', 'audio/aac', 'audio/ogg', 'audio/wav', 'audio/x-wav', 'audio/webm'])
on conflict (id) do update set public = true, file_size_limit = 10485760,
  allowed_mime_types = array['audio/mpeg', 'audio/mp4', 'audio/x-m4a', 'audio/aac', 'audio/ogg', 'audio/wav', 'audio/x-wav', 'audio/webm'];

drop policy if exists cfaudio_read on storage.objects;
drop policy if exists cfaudio_ins on storage.objects;
drop policy if exists cfaudio_del on storage.objects;
create policy cfaudio_read on storage.objects for select to authenticated
  using (bucket_id = 'cf-audio' and is_staff() and (storage.foldername(name))[1] = my_school()::text);
create policy cfaudio_ins on storage.objects for insert to authenticated
  with check (bucket_id = 'cf-audio' and is_staff() and (storage.foldername(name))[1] = my_school()::text);
create policy cfaudio_del on storage.objects for delete to authenticated
  using (bucket_id = 'cf-audio' and is_staff() and (storage.foldername(name))[1] = my_school()::text);
