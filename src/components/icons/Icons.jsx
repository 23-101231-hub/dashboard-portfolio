const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const make = (paths) =>
  function Icon(props) {
    return (
      <svg {...base} {...props}>
        {paths}
      </svg>
    );
  };

export const IconGrid = make(
  <>
    <rect x="3.5" y="3.5" width="7" height="7" />
    <rect x="13.5" y="3.5" width="7" height="4.5" />
    <rect x="13.5" y="11" width="7" height="9.5" />
    <rect x="3.5" y="13.5" width="7" height="7" />
  </>
);
export const IconFolder = make(
  <>
    <path d="M3 6.5V19h18V8.5h-9L10 6.5H3Z" />
    <path d="M8 16v-3M12 16v-5M16 16v-2" />
  </>
);
export const IconTag = make(
  <>
    <path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.3 7.3a1 1 0 0 1-1.4 0L3.5 12.2Z" />
    <circle cx="8" cy="8" r="1.4" />
  </>
);
export const IconWrench = make(
  <path d="M14.7 6.3a4.5 4.5 0 0 0-5.9 5.9L3.5 17.5a2.1 2.1 0 0 0 3 3l5.3-5.3a4.5 4.5 0 0 0 5.9-5.9l-2.6 2.6-2.6-.4-.4-2.6 2.6-2.6Z" />
);
export const IconInbox = make(
  <>
    <path d="M3.5 13.5 6 5h12l2.5 8.5V19h-17v-5.5Z" />
    <path d="M3.5 13.5H9l1 2.5h4l1-2.5h5.5" />
  </>
);
export const IconSettings = make(
  <>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" />
  </>
);
export const IconBell = make(
  <>
    <path d="M18 8.5a6 6 0 0 0-12 0c0 7-3 8.5-3 8.5h18s-3-1.5-3-8.5Z" />
    <path d="M13.7 20.5a2 2 0 0 1-3.4 0" />
  </>
);
export const IconArrowRight = make(<path d="M4 12h16m-6-6 6 6-6 6" />);
export const IconArrowLeft = make(<path d="M20 12H4m6-6-6 6 6 6" />);
export const IconPlus = make(<path d="M12 5v14M5 12h14" />);
export const IconX = make(<path d="m6 6 12 12M18 6 6 18" />);
export const IconSearch = make(
  <>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.2-4.2" />
  </>
);
export const IconEye = make(
  <>
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </>
);
export const IconPencil = make(
  <>
    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" />
    <path d="m14.5 5.5 3 3" />
  </>
);
export const IconTrash = make(
  <>
    <path d="M4 6.5h16M9 6.5V4h6v2.5M6 6.5 7 21h10l1-14.5" />
    <path d="M10 10.5v6.5M14 10.5v6.5" />
  </>
);
export const IconBriefcase = make(
  <>
    <rect x="3" y="7" width="18" height="13" rx="1.5" />
    <path d="M8.5 7V4.5h7V7M3 12.5h18M11 12v2h2v-2" />
  </>
);
export const IconMessage = make(
  <path d="M20.5 15a2 2 0 0 1-2 2H7l-3.5 3.5V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v10Z" />
);
export const IconSparkle = make(
  <path d="M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3 3M15.4 15.4l3 3M5.6 18.4l3-3M15.4 8.6l3-3" />
);
export const IconCheck = make(<path d="m4.5 12.5 5 5 10-11" />);
export const IconArchive = make(
  <>
    <rect x="3" y="4" width="18" height="4.5" />
    <path d="M5 8.5V20h14V8.5M10 12.5h4" />
  </>
);
export const IconMail = make(
  <>
    <rect x="2.5" y="5" width="19" height="14" />
    <path d="m3 6 9 7 9-7" />
  </>
);
export const IconMailOpen = make(
  <>
    <path d="M2.5 10 12 3.5 21.5 10v10h-19V10Z" />
    <path d="m3 10.5 9 6 9-6" />
  </>
);
export const IconImage = make(
  <>
    <rect x="3" y="4" width="18" height="16" />
    <circle cx="8.5" cy="9.5" r="1.6" />
    <path d="m21 15.5-5-5-9.5 9.5" />
  </>
);
export const IconUpload = make(<path d="M12 16V4m-5 5 5-5 5 5M4 15v5h16v-5" />);
export const IconLink = make(
  <>
    <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1" />
    <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
  </>
);
export const IconExternal = make(<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" />);
export const IconMenu = make(<path d="M4 7h16M4 12h16M4 17h16" />);
export const IconAlert = make(
  <>
    <path d="M12 3.5 2.5 20h19L12 3.5Z" />
    <path d="M12 10v4.5M12 17.2v.1" />
  </>
);
export const IconReset = make(<path d="M4 4v6h6M4.5 15a8 8 0 1 0 1.9-8.3L4 10" />);
export const IconStar = make(<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8L12 3.5Z" />);
export const IconLayers = make(<path d="m12 3.5 9 5-9 5-9-5 9-5ZM3 12.5l9 5 9-5M3 16.5l9 4.5 9-4.5" />);
export const IconFlow = make(
  <>
    <rect x="3" y="3.5" width="6.5" height="6.5" />
    <rect x="14.5" y="14" width="6.5" height="6.5" />
    <path d="M6.25 10v7.25h8.25" />
  </>
);
export const IconUser = make(
  <>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20.5c.6-4 3.8-6 8-6s7.4 2 8 6" />
  </>
);
export const IconAward = make(
  <>
    <circle cx="12" cy="9" r="5.5" />
    <path d="M8.5 13.5 7 21l5-2.500L17 21l-1.5-7.5" />
  </>
);
export const IconHelp = make(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.5 9.500a2.5 2.5 0 1 1 3.7 2.200c-.8.4-1.2.9-1.2 1.800M12 16.700v.1" />
  </>
);
export const IconShare = make(
  <>
    <circle cx="6" cy="12" r="2.5" />
    <circle cx="17.5" cy="5.5" r="2.5" />
    <circle cx="17.5" cy="18.5" r="2.5" />
    <path d="m8.2 10.8 7.1-4.100M8.2 13.200l7.1 4.1" />
  </>
);
export const IconWheel = make(
  <>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="2.5" />
    <path d="M12 3.5v6M12 14.5v6M3.5 12h6M14.5 12h6" />
  </>
);
export const IconFile = make(<path d="M14 3H5.500v18h13V7.500L14 3Zm0 0v4.500h4.500M9 12.500h6M9 16.500h6" />);
export const IconCollapse = make(<path d="M3.5 4.500h17v15h-17zM9 4.500v15M16 9.5 13.5 12l2.5 2.5" />);
