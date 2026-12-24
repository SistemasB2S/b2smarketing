-- Security hardening: legacy public intake RPCs are no longer used by the current site.
-- Keep the functions available for audit history, but remove anonymous execution.
revoke execute on function public.submit_b2s_application(jsonb, text) from anon, authenticated, public;
revoke execute on function public.submit_b2s_preview(jsonb, text) from anon, authenticated, public;
