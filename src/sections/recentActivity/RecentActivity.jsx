import Panel from "../../components/panel/Panel";
import { IconInbox, IconLink, IconPencil, IconSparkle, IconTag, IconTrash, IconWrench } from "../../components/icons/Icons";
import { useData } from "../../context/DataContext";
import { timeAgo } from "../../utils/format";
import "./RecentActivity.css";

const ICON = { project: IconPencil, category: IconTag, tool: IconWrench, message: IconInbox, page: IconLink };

function sentence(a) {
  if (a.entity === "message") {
    if (a.action === "received") return <>New message from <strong>{a.label}</strong></>;
    return <>Message from <strong>{a.label}</strong> was {a.action}</>;
  }
  const kind = a.entity === "project" ? "" : ` ${a.entity}`;
  return (
    <>
      <strong>{a.label}</strong>
      {kind} was {a.action === "updated" ? "recently updated" : a.action}
    </>
  );
}

export default function RecentActivity({ limit = 4 }) {
  const { db } = useData();
  const list = db.activity_log.slice(0, limit);

  return (
    <Panel title="Recent activity">
      {list.length === 0 && <p className="empty">Nothing yet.</p>}
      <ul className="activity">
        {list.map((a) => {
          const Icon = a.action === "deleted" ? IconTrash : a.action === "published" || a.action === "created" ? IconSparkle : ICON[a.entity] || IconPencil;
          return (
            <li key={a.id} className="activity__row">
              <span className="activity__icon">
                <Icon />
              </span>
              <div>
                <p>{sentence(a)}</p>
                <small>{timeAgo(a.created_at)}</small>
              </div>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
