-- The server accepts public submissions. Anonymous browser access stays closed.
-- Staff permissions below remain subject to the existing CRM row-level policies.
grant insert (
  type, full_name, work_email, company_name, country, service_required,
  estimated_workload, engagement_model, message, privacy_consent,
  submission_hash, source_page
) on public.enquiries to service_role;
grant usage on sequence public.enquiry_ref_seq to service_role;

grant select (id, role, is_active) on public.admin_profiles to authenticated;
grant select (
  id, reference, type, status, full_name, work_email, company_name, country,
  service_required, estimated_workload, engagement_model, message, created_at, archived
) on public.enquiries to authenticated;
grant update (status) on public.enquiries to authenticated;

notify pgrst, 'reload schema';
