import { Link } from "react-router-dom";
import Panel from "../../components/panel/Panel";
import { useData } from "../../context/DataContext";
import { timeAgo } from "../../utils/format";
import "./RecentMessages.css";

export default function RecentMessages({ limit = 3 }) {
  const { db } = useData();
  const list = db.contact_messages.filter((m) => m.status !== "archived").slice(0, limit);

  return (
    <Panel
      title="Recent messages"
      action={
        <Link to="/messages" className="link-btn">
          Open inbox
        </Link>
      }
    >
      {list.length === 0 && <p className="empty">Inbox is empty.</p>}
      <ul className="inbox-mini">
        {list.map((m) => (
          <li key={m.id}>
            <Link to={`/messages?id=${m.id}`} className={`inbox-mini__row ${m.status === "unread" ? "is-unread" : ""}`}>
              <div>
                <strong>{m.name}</strong>
                <p>{m.message}</p>
              </div>
              <small>{timeAgo(m.created_at)}</small>
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
