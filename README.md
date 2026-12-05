# NEXA Advisory & Consulting

NEXA’s outsourcing website is generated from `src/` by `build.mjs`. Vercel runs the build, publishes `dist/` and serves the two `/api/` functions. The repository also retains Netlify aliases for the same endpoints. The repository is the source of truth for services, industries and brochure-aligned prices.

## Build and check

```sh
npm run build
npm run verify
node --test scripts/enquiry.test.mjs
```

## Supabase and deploy previews

Set `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` and the server-only `SUPABASE_SECRET_KEY` in the Vercel project’s server environment, or the equivalent Netlify Functions environment. Use a separate Supabase project for test submissions, or avoid submitting real data to a preview connected to production. Never make the secret key a public variable or put it in Git.

Apply the repository migration to the existing NEXA schema before enabling the forms. It grants only the privileges used by the website. The contact and quote endpoint validates input and writes through the server function using the server secret. Browser visitors receive no database privileges. Staff reads and status edits use the user’s Supabase Auth token and the existing CRM RLS policies.

For `/staff/enquiries`, create the intended employee in Supabase Auth and link their user ID to an active row in `public.admin_profiles`. The existing CRM roles `SALES`, `ADMIN` and `SUPER_ADMIN` can view and update enquiries. The dashboard loads the 50 latest enquiries. Contact and quote requests appear there without email alerts.

Career CV submissions retain the website’s existing Formspree form. Calendly still handles bookings, and the blog remains on its own domain. Update both `vercel.json` and the build’s legacy route map when retiring a public URL. The verifier checks that both hosting configurations agree.

The connected Vercel project currently uses `dist` as its root. Run `npm run build:vercel` and commit the generated `dist/` changes together with the source. The bundle includes its own build configuration and function dependencies. Its build serves only the generated site files. When changing to a repo-root deployment later, use the top-level `vercel.json` and drop the generated deployment bundle from version control.
