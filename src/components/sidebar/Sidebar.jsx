import { NavLink } from "react-router-dom";
import logo from "../../assets/fofa-logo.png";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { SITE_PAGES } from "../../data/sitePages";
import { initials } from "../../utils/format";
import { IconArrowRight, IconFolder, IconGrid, IconInbox, IconSettings, IconTag, IconWrench, IconX } from "../icons/Icons";
import "./Sidebar.css";

export const NAV = [
  { to: "/", label: "Overview", icon: IconGrid, end: true },
  { to: "/projects", label: "Projects", icon: IconFolder },
  { to: "/categories", label: "Categories", icon: IconTag },
  { to: "/tools", label: "Tools", icon: IconWrench },
  { to: "/messages", label: "Messages", icon: IconInbox, badge: true },
  { to: "/settings", label: "Settings", icon: IconSettings },
];

export default function Sidebar({ open, onClose }) {
  const { admin, unread } = useData();
  const { signOut } = useAuth();

  return (
    <>
      <div className={`sidebar-scrim ${open ? "is-open" : ""}`} onClick={onClose} aria-hidden="true" />
      <aside className={`sidebar ${open ? "is-open" : ""}`} aria-label="Dashboard navigation">
        <div className="sidebar__brand">
          <NavLink to="/" onClick={onClose} aria-label="FoFa portfolio admin, overview">
            <img src={logo} alt="FoFa" className="sidebar__logo" />
          </NavLink>
          <span className="sidebar__tag">Portfolio Admin</span>
          <button type="button" className="sidebar__close icon-btn icon-btn--sm" onClick={onClose} aria-label="Close menu">
            <IconX />
          </button>
        </div>

        <nav className="sidebar__nav">
          <p className="sidebar__group label">Workspace</p>
          {NAV.map(({ to, label, icon: Icon, end, badge }) => (
            <NavLink key={to} to={to} end={end} onClick={onClose} className="sidebar__link">
              <Icon className="sidebar__icon" />
              <span>{label}</span>
              {badge && unread > 0 && (
                <span className="sidebar__badge" aria-label={`${unread} unread`}>
                  {unread}
                </span>
              )}
            </NavLink>
          ))}
          <p className="sidebar__group sidebar__group--next label">Website pages</p>
          {SITE_PAGES.map(({ slug, label }) => (
            <NavLink key={slug} to={`/pages/${slug}`} onClick={onClose} className="sidebar__link sidebar__link--page">
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__foot">
          <NavLink to="/settings" onClick={onClose} className="sidebar__me">
            <span className="sidebar__avatar">{initials(admin.full_name)}</span>
            <span>
              <strong>{admin.full_name}</strong>
              <small>{admin.role}</small>
            </span>
          </NavLink>
          <button type="button" className="sidebar__out" onClick={signOut}>
            Sign out <IconArrowRight />
          </button>
        </div>
      </aside>
    </>
  );
}
