import {
  IconAward, IconFile, IconFlow, IconFolder, IconGrid, IconHelp, IconImage, IconInbox,
  IconLayers, IconSettings, IconShare, IconStar, IconTag, IconUser, IconWheel, IconWrench,
} from "../components/icons/Icons";
import { SITE_PAGES } from "./sitePages";

export const NAV_GROUPS = [
  {
    title: "Manage",
    items: [
      { to: "/", label: "Overview", icon: IconGrid, end: true },
      { to: "/projects", label: "Projects", icon: IconFolder },
      { to: "/categories", label: "Work categories", icon: IconTag },
      { to: "/pages/categories", label: "Wheel categories", icon: IconWheel },
      { to: "/messages", label: "Messages", icon: IconInbox, badge: true },
      { to: "/media", label: "Media library", icon: IconImage },
      { to: "/case-studies", label: "Case studies", icon: IconFile },
    ],
  },
  {
    title: "Portfolio",
    items: [
      { to: "/tools", label: "Tools", icon: IconWrench },
      { to: "/pages/skills", label: "Skills", icon: IconStar },
      { to: "/pages/services", label: "Services", icon: IconLayers },
      { to: "/pages/workflow", label: "Workflow", icon: IconFlow },
      { to: "/pages/about", label: "Profile & About", icon: IconUser },
      { to: "/pages/certifications", label: "Certifications", icon: IconAward },
      { to: "/pages/faq", label: "FAQ", icon: IconHelp },
      { to: "/pages/social", label: "Social links", icon: IconShare },
    ],
  },
];

export const ACCOUNT = { title: "Account", items: [{ to: "/settings", label: "Settings", icon: IconSettings }] };

export const NAV = [...NAV_GROUPS, ACCOUNT].flatMap((g) => g.items);

export const OTHER_PAGES = SITE_PAGES.filter((p) => !NAV.some((n) => n.to === `/pages/${p.slug}`));
