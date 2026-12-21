import { useState } from "react";
import { Link } from "react-router-dom";
import Modal from "../../components/modal/Modal";
import PageHeader from "../../components/pageHeader/PageHeader";
import { IconPlus } from "../../components/icons/Icons";
import { useData } from "../../context/DataContext";
import { caseStudyPage, isWritten } from "../../data/caseStudies";
import { pageContent } from "../../data/sitePages";
import { siteSlug } from "../../utils/format";
import "./CaseStudiesPage.css";

const FILTERS = ["All", "Written", "Not written"];

export default function CaseStudiesPage() {
  const { db, categoryById } = useData();
  const [filter, setFilter] = useState("All");
  const [adding, setAdding] = useState(false);

  const newest = [...db.projects].sort((a, b) => b.created_at.localeCompare(a.created_at));
  const rows = newest.map((project) => {
    const category = categoryById[project.category_id];
    const page = caseStudyPage(project, category);
    const saved = db.site_pages.find((p) => p.slug === page.slug);
    return { project, category, slug: siteSlug(project), written: isWritten(pageContent(page, saved?.content)) };
  });
  const count = { All: rows.length, Written: rows.filter((r) => r.written).length };
  count["Not written"] = count.All - count.Written;
  const left = rows.filter((r) => !r.written);
  const shown = rows.filter((r) => filter === "All" || r.written === (filter === "Written"));

  return (
    <div>
      <PageHeader eyebrow="The making of" title="Case studies" text="Open a project to write its problem, idea, steps and result. A project gets a case study on the website once it's written.">
        <button type="button" className="btn btn--primary" onClick={() => setAdding(true)}>
          <IconPlus /> Add case study
        </button>
      </PageHeader>

      <div className="cases__filters" role="group" aria-label="Filter case studies">
        {FILTERS.map((f) => (
          <button key={f} type="button" className="cases__filter" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f} <span>{count[f]}</span>
          </button>
        ))}
      </div>

      {shown.length ? (
        <ul className="cases">
          {shown.map(({ project, category, slug, written }) => (
            <li key={project.id}>
              <Link to={`/case-studies/${slug}`} className="case">
                {project.thumbnail_url ? <img src={project.thumbnail_url} alt="" loading="lazy" /> : <span className="case__noimg" />}
                <span className="case__info">
                  <strong>{project.title}</strong>
                  <span>
                    {category?.name}
                    {project.status !== "published" && " · Draft"}
                  </span>
                </span>
                <span className={`case__state ${written ? "is-written" : ""}`}>{written ? "Written" : "Not written"}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty">
          <strong>Nothing here</strong>
          No project matches this filter.
        </div>
      )}

      <Modal open={adding} size="sm" eyebrow="Create case study" title="Which project?" onClose={() => setAdding(false)}>
        <Link to="/projects/new?case-study=1" className="btn btn--primary btn--block">
          <IconPlus /> A new project
        </Link>
        <p className="cases__hint">Add the project first, then its case study opens by itself.</p>
        {left.length > 0 && (
          <>
            <p className="label">Projects without a case study</p>
            <ul className="cases__pick">
              {left.map(({ project, category, slug }) => (
                <li key={project.id}>
                  <Link to={`/case-studies/${slug}`} className="case">
                    {project.thumbnail_url ? <img src={project.thumbnail_url} alt="" /> : <span className="case__noimg" />}
                    <span className="case__info">
                      <strong>{project.title}</strong>
                      <span>{category?.name}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </Modal>
    </div>
  );
}
