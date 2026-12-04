# Rasel Sheikh – Portfolio

A modern, minimalist portfolio and research showcase engineered with React, TypeScript, Tailwind CSS, Framer Motion, and Supabase.

## Features
- **Editorial Design System**: Custom typography with Bricolage Grotesque & JetBrains Mono, ivory/cream/olive/lime color palette.
- **Micro-interactions**: Smooth spring reveal animations, sticky magnetic pill navigation, scroll progress bar, and interactive cards.
- **Dynamic Content**:
  - Hero with rotating decorative badge and availability status
  - Projects with live links and tech stacks
  - Research & Publications with paper links and status tags
  - Interactive Skills matrix with category highlighting
  - Education & Work Experience timeline
  - Verified Certificates and Credentials showcase
  - Direct contact links and social profiles
- **Admin Dashboard** (`/admin`):
  - Protected CMS with Supabase Auth (and local demo mode fallback)
  - Full CRUD for projects, research, publications, skills, timeline, certificates, profiles, and social links
  - Media file upload support with public storage URLs
  - Publish / Draft toggles and ordering

## Supabase Setup
1. Copy `.env.example` to `.env` and fill in your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
2. Run the SQL script in `supabase/schema.sql` inside your Supabase project's SQL Editor.
3. In **Authentication > Users**, create an admin user with your email and password.
4. Grant that user admin access by running:
   ```sql
   insert into admin_profiles (id) values ('<USER_UUID_FROM_AUTH_USERS>');
   ```
5. Run the dev server:
   - Public site: `/`
   - Admin CMS: `/admin/login` (or `/admin`)
