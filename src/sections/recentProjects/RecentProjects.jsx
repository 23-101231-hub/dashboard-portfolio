import { Link } from "react-router-dom";
import Panel from "../../components/panel/Panel";
import StatusBadge from "../../components/statusBadge/StatusBadge";
import { IconArrowRight, IconPencil } from "../../components/icons/Icons";
import { useData } from "../../context/DataContext";
import { timeAgo } from "../../utils/format";
import "./RecentProjects.css";

export default function RecentProjects({ limit = 4 }) {
  const { db, categoryById } = useData();
  const list = [...db.projects].sort((a, b) => b.updated_at.localeCompare(a.updated_at)).slice(0, limit);

  return (
    <Panel
      title="Recent projects"
      action={
        <Link to="/projects" className="link-btn">
          View all <IconArrowRight />
        </Link>
      }
    >
      {list.length === 0 && (
        <div className="empty">
          <strong>No projects yet</strong>Add your first project to see it here.
        </div>
      )}
      <ul className="recent">
        {list.map((p) => (
          <li key={p.id} className="recent__row">
            <img src={p.thumbnail_url} alt="" className="recent__thumb" loading="lazy" />
            <div className="recent__info">
              <strong>{p.title}</strong>
              <span>{categoryById[p.category_id]?.name || "Uncategorised"}</span>
            </div>
            <StatusBadge status={p.status} />
            <span className="recent__time">{timeAgo(p.updated_at)}</span>
            <Link to={`/projects/${p.id}/edit`} className="icon-btn" aria-label={`Edit ${p.title}`}>
              <IconPencil />
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
