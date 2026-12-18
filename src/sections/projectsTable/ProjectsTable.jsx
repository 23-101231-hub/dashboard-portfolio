import { Link } from "react-router-dom";
import StatusBadge from "../../components/statusBadge/StatusBadge";
import { IconEye, IconPencil, IconTrash } from "../../components/icons/Icons";
import { useData } from "../../context/DataContext";
import { formatDate } from "../../utils/format";
import "./ProjectsTable.css";

export default function ProjectsTable({ rows, onView, onDelete }) {
  const { categoryById, toolsFor } = useData();

  if (rows.length === 0)
    return (
      <div className="ptable ptable--empty empty">
        <strong>No projects found</strong>
        Try another search or clear the filters.
      </div>
    );

  return (
    <div className="ptable">
      <table>
        <thead>
          <tr>
            <th>Thumbnail</th>
            <th>Project title</th>
            <th>Category</th>
            <th>Tools</th>
            <th>Status</th>
            <th>Last updated</th>
            <th className="ptable__actions-head">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.id}>
              <td>
                <img src={p.thumbnail_url} alt="" className="ptable__thumb" loading="lazy" />
              </td>
              <td className="ptable__title">
                <Link to={`/projects/${p.id}/edit`}>{p.title}</Link>
                <small>/{p.slug}</small>
              </td>
              <td className="ptable__cat">{categoryById[p.category_id]?.name || "—"}</td>
              <td>
                <div className="ptable__tools">
                  {toolsFor(p.id).map((t) => (
                    <span key={t.id} className="chip">
                      {t.name}
                    </span>
                  ))}
                </div>
              </td>
              <td>
                <StatusBadge status={p.status} />
              </td>
              <td className="ptable__date">{formatDate(p.updated_at)}</td>
              <td>
                <div className="ptable__actions">
                  <button type="button" className="icon-btn" onClick={() => onView(p)} aria-label={`Preview ${p.title}`}>
                    <IconEye />
                  </button>
                  <Link to={`/projects/${p.id}/edit`} className="icon-btn" aria-label={`Edit ${p.title}`}>
                    <IconPencil />
                  </Link>
                  <button type="button" className="icon-btn icon-btn--danger" onClick={() => onDelete(p)} aria-label={`Delete ${p.title}`}>
                    <IconTrash />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
