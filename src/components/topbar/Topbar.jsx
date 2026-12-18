import { Link } from "react-router-dom";
import { useData } from "../../context/DataContext";
import { initials } from "../../utils/format";
import { IconArrowRight, IconBell, IconMenu } from "../icons/Icons";
import "./Topbar.css";

export const PORTFOLIO_URL = "https://faridarashad.com";

export default function Topbar({ title, onMenu }) {
  const { admin, unread } = useData();

  return (
    <header className="topbar">
      <button type="button" className="topbar__menu icon-btn" onClick={onMenu} aria-label="Open menu">
        <IconMenu />
      </button>
      <div className="topbar__crumbs">
        <span className="label">FoFa / Admin</span>
        <strong>{title}</strong>
      </div>

      <div className="topbar__right">
        <Link to="/messages" className="topbar__bell" aria-label={unread ? `${unread} unread messages` : "Messages"}>
          <IconBell />
          {unread > 0 && <span className="topbar__dot" />}
        </Link>
        <Link to="/settings" className="topbar__me">
          <span className="topbar__avatar">{initials(admin.full_name)}</span>
          <span className="topbar__who">
            <strong>{admin.full_name}</strong>
            <small>Administrator</small>
          </span>
        </Link>
        <a href={PORTFOLIO_URL} target="_blank" rel="noreferrer" className="btn topbar__view">
          View portfolio <IconArrowRight />
        </a>
      </div>
    </header>
  );
}
