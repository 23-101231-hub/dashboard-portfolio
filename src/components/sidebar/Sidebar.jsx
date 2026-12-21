import { NavLink } from "react-router-dom";
import logo from "../../assets/fofa-logo.png";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { ACCOUNT, NAV_GROUPS, OTHER_PAGES } from "../../data/navigation";
import { initials } from "../../utils/format";
import { IconArrowRight, IconCollapse, IconX } from "../icons/Icons";
import "./Sidebar.css";

function NavGroup({ group, unread, onClose }) {
  return (
    <>
      <p className="sidebar__group label">{group.title}</p>
      {group.items.map(({ to, label, icon: Icon, end, badge }) => (
        <NavLink key={to} to={to} end={end} onClick={onClose} className="sidebar__link" title={label}>
          <Icon className="sidebar__icon" />
          <span className="sidebar__text">{label}</span>
          {badge && unread > 0 && (
            <span className="sidebar__badge" aria-label={`${unread} unread`}>
              {unread}
            </span>
          )}
        </NavLink>
      ))}
    </>
  );
}

export default function Sidebar({ open, onClose, collapsed, onCollapse }) {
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
          {NAV_GROUPS.map((g) => (
            <NavGroup key={g.title} group={g} unread={unread} onClose={onClose} />
          ))}
          <div className="sidebar__pages">
            <p className="sidebar__group label">Website content</p>
            {OTHER_PAGES.map(({ slug, label }) => (
              <NavLink key={slug} to={`/pages/${slug}`} onClick={onClose} className="sidebar__link sidebar__link--page">
                {label}
              </NavLink>
            ))}
          </div>
          <NavGroup group={ACCOUNT} unread={unread} onClose={onClose} />
        </nav>

        <div className="sidebar__foot">
          <button type="button" className="sidebar__collapse" onClick={onCollapse} aria-expanded={!collapsed} aria-label={collapsed ? "Expand menu" : "Collapse menu"} title={collapsed ? "Expand" : "Collapse"}>
            <IconCollapse className="sidebar__icon" />
            <span className="sidebar__text">Collapse</span>
          </button>
          <NavLink to="/settings" onClick={onClose} className="sidebar__me">
            <span className="sidebar__avatar">{initials(admin.full_name)}</span>
            <span className="sidebar__text">
              <strong>{admin.full_name}</strong>
              <small>{admin.role}</small>
            </span>
          </NavLink>
          <button type="button" className="sidebar__out" onClick={signOut} aria-label="Sign out" title="Sign out">
            <span className="sidebar__text">Sign out</span> <IconArrowRight />
          </button>
        </div>
      </aside>
    </>
  );
}
