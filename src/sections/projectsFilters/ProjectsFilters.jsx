import { IconSearch, IconX } from "../../components/icons/Icons";
import { useData } from "../../context/DataContext";
import "./ProjectsFilters.css";

export const SORTS = {
  newest: { label: "Newest first", fn: (a, b) => b.updated_at.localeCompare(a.updated_at) },
  oldest: { label: "Oldest first", fn: (a, b) => a.updated_at.localeCompare(b.updated_at) },
  az: { label: "Title A–Z", fn: (a, b) => a.title.localeCompare(b.title) },
  za: { label: "Title Z–A", fn: (a, b) => b.title.localeCompare(a.title) },
};

export default function ProjectsFilters({ filters, onChange, onClear }) {
  const { db } = useData();
  const set = (key) => (e) => onChange(key, e.target.value);
  const dirty = filters.q || filters.category || filters.status || filters.sort !== "newest";

  return (
    <div className="filters" role="search">
      <label className="filters__search">
        <IconSearch />
        <span className="sr-only">Search projects</span>
        <input className="input" type="search" placeholder="Search projects..." value={filters.q} onChange={set("q")} />
      </label>
      <div className="filters__row">
        <select className="select" value={filters.category} onChange={set("category")} aria-label="Filter by category">
          <option value="">All categories</option>
          {db.categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select className="select" value={filters.status} onChange={set("status")} aria-label="Filter by status">
          <option value="">All statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>
        <select className="select" value={filters.sort} onChange={set("sort")} aria-label="Sort projects">
          {Object.entries(SORTS).map(([k, s]) => (
            <option key={k} value={k}>
              {s.label}
            </option>
          ))}
        </select>
        <button type="button" className="btn" onClick={onClear} disabled={!dirty}>
          <IconX /> Clear
        </button>
      </div>
    </div>
  );
}
