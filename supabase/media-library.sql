create policy fofa_portfolio_admin_select on storage.objects for select to authenticated using (bucket_id = 'portfolio' and (select public.fofa_is_admin()));
