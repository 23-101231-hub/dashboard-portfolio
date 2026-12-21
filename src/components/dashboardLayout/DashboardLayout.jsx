import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar, { NAV } from "../sidebar/Sidebar";
import { SITE_PAGES } from "../../data/sitePages";
import Topbar from "../topbar/Topbar";
import Toasts from "../toast/Toast";
import "./DashboardLayout.css";

function titleFor(pathname) {
  if (pathname === "/projects/new") return "Add Project";
  if (/^\/projects\/[^/]+\/edit/.test(pathname)) return "Edit Project";
  const page = SITE_PAGES.find((p) => pathname === `/pages/${p.slug}`);
  if (page) return page.label;
  const item = NAV.find((n) => (n.end ? pathname === n.to : pathname.startsWith(n.to)));
  return item ? item.label : "Not found";
}

export default function DashboardLayout() {
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);
  const title = titleFor(pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${title} · FoFa Admin`;
  }, [pathname, title]);

  return (
    <div className="layout">
      <Sidebar open={menu} onClose={() => setMenu(false)} />
      <div className="layout__main">
        <Topbar title={title} onMenu={() => setMenu(true)} />
        <main className="layout__content">
          <Outlet />
        </main>
      </div>
      <Toasts />
    </div>
  );
}
