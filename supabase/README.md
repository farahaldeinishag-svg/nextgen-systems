# KHM Client Management — Supabase setup

1. Create a Supabase project.
2. Open **SQL Editor** and run `schema.sql`.
3. Create your private admin login under **Authentication → Users**.
4. Copy that user's UUID and insert it into `public.admin_users` using the commented SQL at the end of `schema.sql`.
5. Keep the project's service-role key private. Never place it in GitHub Pages or browser JavaScript.

## Security model

- Website visitors can submit a lead only.
- Visitors cannot read, list, edit, or delete leads.
- Only authenticated users listed in `public.admin_users` can read and manage leads.
- The website integration will use the publishable/anon key with Row Level Security enabled.

The public form is not connected to this database yet. Do not advertise automatic saving until the project is connected and an end-to-end submission test succeeds.
