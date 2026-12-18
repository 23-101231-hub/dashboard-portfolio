# FoFa · Portfolio Admin Dashboard

Admin dashboard for [faridarashad.com](https://faridarashad.com), built with React + Vite + React Router.

```bash
npm install
npm run dev
```

## Structure

```
src/
  App.jsx                 routes
  index.css               design tokens + shared buttons / inputs
  context/DataContext.jsx all CRUD (one function per SQL action) — swap for Supabase later
  data/seed.js            demo rows, one array per database table (real portfolio content)
  utils/format.js         dates, slugs, image upload helper
  components/             reusable UI: sidebar, topbar, modal, toast, panel, statCard, statusBadge, imagePicker, icons
  sections/               page sections: recentProjects, projectsTable, projectsFilters, categoryForm, ...
  pages/                  OverviewPage, ProjectsPage, ProjectFormPage, CategoriesPage, ToolsPage, MessagesPage, SettingsPage, ErrorPage
public/projects/          project thumbnails + gallery images
```

## Tables (seed.js → Supabase later)

`admins`, `categories`, `projects`, `project_images`, `tools`, `project_tools` (junction), `contact_messages`, `activity_log` (optional).

- Deleting a project removes its `project_images` and `project_tools` rows (ON DELETE CASCADE).
- Deleting a category with projects asks where to move them first (ON DELETE RESTRICT).
- Opening an unread message sets its status to `read`.

Data is kept in localStorage for now. Settings → Reset demo data restores the original content.
