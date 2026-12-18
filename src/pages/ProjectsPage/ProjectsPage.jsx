import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PageHeader from "../../components/pageHeader/PageHeader";
import { ConfirmDialog } from "../../components/modal/Modal";
import { IconPlus } from "../../components/icons/Icons";
import { useData } from "../../context/DataContext";
import ProjectsFilters, { SORTS } from "../../sections/projectsFilters/ProjectsFilters";
import ProjectsTable from "../../sections/projectsTable/ProjectsTable";
import ProjectPreview from "../../sections/projectPreview/ProjectPreview";
import "./ProjectsPage.css";

export default function ProjectsPage() {
  const { db, categoryById, toolsFor, imagesFor, deleteProject, toast } = useData();
  const [params, setParams] = useSearchParams();
  const [viewing, setViewing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const filters = {
    q: params.get("q") || "",
    category: params.get("category") || "",
    status: params.get("status") || "",
    sort: params.get("sort") || "newest",
  };

  const change = (key, value) => {
    const next = new URLSearchParams(params);
    if (value && !(key === "sort" && value === "newest")) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const rows = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return db.projects
      .filter((p) => !filters.category || p.category_id === filters.category)
      .filter((p) => !filters.status || p.status === filters.status)
      .filter((p) => {
        if (!q) return true;
        const hay = [p.title, p.slug, p.platform, categoryById[p.category_id]?.name, ...toolsFor(p.id).map((t) => t.name)]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      })
      .sort((SORTS[filters.sort] || SORTS.newest).fn);
  }, [db.projects, filters.q, filters.category, filters.status, filters.sort, categoryById, toolsFor]);

  const confirmDelete = async () => {
    const project = deleting;
    setDeleting(null);
    try {
      await deleteProject(project.id);
      toast(`"${project.title}" was deleted with its images and tool links.`);
    } catch {
      return;
    }
  };

  const delImages = deleting ? imagesFor(deleting.id).length : 0;
  const delTools = deleting ? toolsFor(deleting.id).length : 0;

  return (
    <div className="projects-page">
      <PageHeader eyebrow="Portfolio library" title="My projects" text="Manage, organize and publish your creative work.">
        <Link to="/projects/new" className="btn btn--primary">
          <IconPlus /> Add new project
        </Link>
      </PageHeader>

      <ProjectsFilters filters={filters} onChange={change} onClear={() => setParams({}, { replace: true })} />

      <div className="projects-page__bar">
        <span className="projects-page__count">
          {rows.length} {rows.length === 1 ? "project" : "projects"}
          {rows.length !== db.projects.length && <em> of {db.projects.length}</em>}
        </span>
        <span className="projects-page__note">Frontend demo data • Stored locally</span>
      </div>

      <ProjectsTable rows={rows} onView={setViewing} onDelete={setDeleting} />

      <ProjectPreview project={viewing} onClose={() => setViewing(null)} />

      <ConfirmDialog
        open={!!deleting}
        title="Delete this project?"
        confirmLabel="Yes, delete project"
        onClose={() => setDeleting(null)}
        onConfirm={confirmDelete}
      >
        {deleting && (
          <>
            <p>
              <strong>{deleting.title}</strong> will be removed from the dashboard
              {deleting.status === "published" ? " and from faridarashad.com" : ""}. The related records go with it:
            </p>
            <ul>
              <li>
                {delImages} project image{delImages === 1 ? "" : "s"} (project_images)
              </li>
              <li>
                {delTools} tool link{delTools === 1 ? "" : "s"} (project_tools) — the tools themselves stay
              </li>
            </ul>
            <p>This can&apos;t be undone.</p>
          </>
        )}
      </ConfirmDialog>
    </div>
  );
}
