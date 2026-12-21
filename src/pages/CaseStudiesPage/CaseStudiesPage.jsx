import { useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../../components/pageHeader/PageHeader";
import { useData } from "../../context/DataContext";
import { caseStudyPage, isWritten } from "../../data/caseStudies";
import { pageContent } from "../../data/sitePages";
import { siteSlug } from "../../utils/format";
import "./CaseStudiesPage.css";

const FILTERS = ["All", "Written", "Not written"];

export default function CaseStudiesPage() {
  const { db, categoryById } = useData();
  const [filter, setFilter] = useState("All");

  const rows = db.projects.map((project) => {
    const category = categoryById[project.category_id];
    const page = caseStudyPage(project, category);
    const saved = db.site_pages.find((p) => p.slug === page.slug);
    return { project, category, slug: siteSlug(project), written: isWritten(pageContent(page, saved?.content)) };
  });
  const count = { All: rows.length, Written: rows.filter((r) => r.written).length };
  count["Not written"] = count.All - count.Written;
  const shown = rows.filter((r) => filter === "All" || r.written === (filter === "Written"));

  return (
    <div>
      <PageHeader eyebrow="The making of" title="Case studies" text="Open a project to write its problem, idea, steps and result. A project gets a case study on the website once it's written." />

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
                  <span>{category?.name}</span>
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
    </div>
  );
}
