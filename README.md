# FoFa · Portfolio Admin Dashboard

Admin dashboard for [faridarashad.com](https://faridarashad.com), built with React + Vite + React Router.

```bash
npm install
cp .env.example .env
npm start
```

Put your Supabase anon public key in `.env` (Supabase → Project Settings → API). Sign in with an account that is in the `admins` table.

## Structure

```
src/
  App.jsx                 routes
  index.css               design tokens + shared buttons / inputs
  context/AuthContext.jsx sign in / sign out, checks the user is in the admins table
  context/DataContext.jsx all CRUD against Supabase (one function per SQL action)
  utils/supabase.js       Supabase client, image URLs and uploads
  utils/format.js         dates, slugs, image resize helper
  components/             reusable UI: sidebar, topbar, modal, toast, panel, statCard, statusBadge, imagePicker, icons
  sections/               page sections: recentProjects, projectsTable, projectsFilters, categoryForm, ...
  pages/                  LoginPage, OverviewPage, ProjectsPage, ProjectFormPage, CategoriesPage, ToolsPage, MessagesPage, MediaPage, CaseStudiesPage, CaseStudyPage, SitePage (website page editor), SettingsPage, ErrorPage
public/images/projects/   project thumbnails + gallery images
supabase/media-library.sql lets admins list and delete uploads
supabase/site-pages.sql   website pages table + the text of every page
supabase/real-content.sql schema changes + the website's real content
```

## Supabase tables

`admins`, `categories`, `projects`, `project_images`, `tools`, `project_tools` (junction), `contact_messages`, `site_pages`, `activity_log`.

`site_pages` has one row per website page, plus one `case-<project>` row for each edited case study. Its fields are listed in `src/data/sitePages.js`.

Row-level security: visitors can read published projects and send contact messages; only admins can create, edit and delete.

- Deleting a project removes its `project_images` and `project_tools` rows (ON DELETE CASCADE).
- Deleting a category with projects asks where to move them first (ON DELETE RESTRICT).
- Opening an unread message sets its status to `read`.

New images are uploaded to the public `portfolio` storage bucket.

## Deploy

`npm run build`, then upload everything inside `dist/` to the `admin` subdomain folder on the server. `public/.htaccess` sends every route to `index.html`.
