# NEXA Advisory & Consulting

NEXA’s outsourcing website is generated from `src/` by `build.mjs`. Netlify runs the build and publishes `dist/`. The repository is the source of truth for services, industries and brochure-aligned prices.

## Build and check

```sh
npm run build
npm run verify
node --test scripts/enquiry.test.mjs
```

## Supabase and deploy previews

Set `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` and the server-only `SUPABASE_SECRET_KEY` in the Netlify environment for Functions. Use a separate Supabase project for test submissions, or avoid submitting real data to a preview connected to production. Never make the secret key a public variable or put it in Git.

Apply the repository migration to the existing NEXA schema before enabling the forms. It grants only the privileges used by the website. The contact and quote endpoint validates input and writes through Netlify using the server secret. Browser visitors receive no database privileges. Staff reads and status edits use the user’s Supabase Auth token and the existing CRM RLS policies.

For `/staff/enquiries`, create the intended employee in Supabase Auth and link their user ID to an active row in `public.admin_profiles`. The existing CRM roles `SALES`, `ADMIN` and `SUPER_ADMIN` can view and update enquiries. The dashboard loads the 50 latest enquiries. Contact and quote requests appear there without email alerts.

Career CV submissions retain the website’s existing Formspree form. Calendly still handles bookings, and the blog remains on its own domain. The generated `dist/_redirects` maps retired public URLs to the new service or sector pages.
