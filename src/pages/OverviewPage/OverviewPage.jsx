import { IconBriefcase, IconEye, IconMessage, IconPencil } from "../../components/icons/Icons";
import StatCard from "../../components/statCard/StatCard";
import { useData } from "../../context/DataContext";
import CategoryDistribution from "../../sections/categoryDistribution/CategoryDistribution";
import QuickActions from "../../sections/quickActions/QuickActions";
import RecentActivity from "../../sections/recentActivity/RecentActivity";
import RecentMessages from "../../sections/recentMessages/RecentMessages";
import RecentProjects from "../../sections/recentProjects/RecentProjects";
import "./OverviewPage.css";

export default function OverviewPage() {
  const { db, admin, unread } = useData();
  const published = db.projects.filter((p) => p.status === "published").length;
  const drafts = db.projects.length - published;
  const firstName = admin.full_name.split(" ")[0];

  return (
    <div className="overview">
      <header className="overview__hello">
        <p className="eyebrow">Creative control center</p>
        <h1 className="display overview__title">Welcome back, {firstName}!</h1>
        <p className="overview__text">Here&apos;s what&apos;s happening with your creative portfolio.</p>
      </header>

      <div className="overview__stats">
        <StatCard label="Total projects" value={db.projects.length} hint="All creative work" icon={IconBriefcase} to="/projects" />
        <StatCard label="Published" value={published} hint="Live on faridarashad.com" icon={IconEye} tone="lime" to="/projects?status=published" />
        <StatCard label="Draft projects" value={drafts} hint="Not on the website yet" icon={IconPencil} to="/projects?status=draft" />
        <StatCard label="Unread messages" value={unread} hint={unread ? "Needs your attention" : "All caught up"} icon={IconMessage} to="/messages?status=unread" />
      </div>

      <RecentProjects />

      <div className="overview__pair">
        <QuickActions />
        <CategoryDistribution />
      </div>

      <div className="overview__pair">
        <RecentActivity />
        <RecentMessages />
      </div>
    </div>
  );
}
