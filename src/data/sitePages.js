import defaults from "./siteContent.json";

export const text = (key, label, extra) => ({ key, label, type: "text", ...extra });
export const area = (key, label, extra) => ({ key, label, type: "area", wide: true, ...extra });
export const lines = (key, label, extra) => ({ key, label, type: "lines", wide: true, ...extra });
const image = (key, label, extra) => ({ key, label, type: "image", wide: true, ...extra });
export const items = (key, label, noun, fields, extra) => ({ key, label, noun, fields, type: "items", wide: true, ...extra });
const required = { required: true };

const TONES = [
  ["lime", "Lime"],
  ["pink", "Pink"],
  ["white", "White"],
];

const BOLD = "Put **two stars** around words to make them bold.";
const PROJECTS_HINT = "Pick the projects and put them in order. With nothing picked, the original selection shows.";

export const SITE_PAGES = [
  {
    slug: "home",
    label: "Home",
    path: "/home",
    text: "The opening words, the selected projects and the “Made lately” wheel.",
    links: [["/pages/services", "Edit services"]],
    groups: [
      {
        title: "Opening",
        fields: [
          text("heroLine1", "Title, first line", required),
          text("heroLine2", "Title, lime word", required),
          text("heroSub", "Subtitle", { wide: true }),
        ],
      },
      {
        title: "Selected work",
        fields: [
          text("workTitle", "Title"),
          text("workAccent", "Title, highlighted word"),
          text("workLink", "Link to all projects", { wide: true }),
          { key: "projects", label: "Projects on the home page", type: "projects", wide: true, hint: PROJECTS_HINT },
        ],
      },
      {
        title: "Made lately",
        fields: [
          text("latelyLine1", "Title, first line"),
          text("latelyLine2", "Title, second line"),
          text("latelyAccent", "Title, highlighted word"),
          text("latelyRing", "Word around the circle"),
          lines("latelyTags", "Tags under the title"),
          items("photos", "Photos", "Photo", [image("image", "Photo"), text("alt", "What the photo shows", { wide: true })], { fixed: true }),
        ],
      },
      {
        title: "Card labels",
        fields: [
          text("cardPhoto", "Photo cards"),
          text("cardBranding", "Branding card"),
          text("cardUiux", "UI/UX card"),
          text("cardCreative", "Creative card"),
          text("cardSystem", "Brand system card"),
          text("cardCoding", "Coding card"),
          text("cardReels", "Reels card"),
        ],
      },
    ],
  },
  {
    slug: "about",
    label: "Profile & About",
    path: "/about",
    text: "The hero with your photo, the projects ribbon and your roles.",
    groups: [
      {
        title: "Hero",
        fields: [
          text("heroTitle", "Big title", { ...required, max: 12 }),
          text("heroSub", "Subtitle"),
          text("heroRoles", "Roles line", { wide: true }),
          text("heroButton", "Button"),
          lines("heroMeta", "Small line at the bottom"),
          image("photo", "Your photo", { hint: "A PNG without a background looks best here." }),
        ],
      },
      { title: "Projects ribbon", fields: [{ key: "projects", label: "Projects in the ribbon", type: "projects", wide: true, hint: PROJECTS_HINT }] },
      {
        title: "Roles",
        fields: [
          text("rolesKicker", "Small text above"),
          text("rolesTitle", "Title"),
          text("rolesAccent", "Title, highlighted words"),
          items(
            "roles",
            "Role cards",
            "Role",
            [
              text("title", "Name", required),
              {
                key: "icon",
                label: "Icon",
                type: "select",
                options: [
                  ["design", "Pen"],
                  ["code", "Code"],
                  ["photo", "Camera"],
                ],
              },
              { key: "tone", label: "Colour", type: "select", options: TONES },
              lines("skills", "Skills"),
              lines("tools", "Tools"),
            ],
            { min: 1, max: 4 }
          ),
        ],
      },
    ],
  },
  {
    slug: "work",
    label: "Work",
    path: "/work",
    text: "The projects on this page come from Projects, and the tabs come from Work categories.",
    links: [
      ["/projects", "Edit projects"],
      ["/categories", "Edit work categories"],
    ],
    groups: [
      {
        title: "Empty category",
        fields: [
          text("emptyTitle", "Title"),
          text("emptyText", "Text", { hint: "The category name is added before it, like “Branding projects are on their way.”" }),
        ],
      },
    ],
  },
  {
    slug: "categories",
    label: "Wheel categories",
    path: "/categories",
    eyebrow: "Categories page",
    text: "The words on the wheel in the Categories page. Changing them doesn't change the Work page.",
    links: [["/categories", "Work categories"]],
    groups: [
      {
        title: "Wheel",
        fields: [
          items(
            "items",
            "Words on the wheel",
            "Category",
            [
              text("name", "Name", required),
              { key: "category", label: "When clicked, open", type: "category", ...required },
              text("group", "Only this group", { hint: "Optional: Websites, Mobile Apps, Smart TV or Smart Watch." }),
            ],
            { min: 2 }
          ),
        ],
      },
    ],
  },
  {
    slug: "gallery",
    label: "Gallery",
    path: "/gallery",
    text: "The words in the 3D exhibition. The rooms and 3D models are part of the website code.",
    groups: [
      {
        title: "On screen",
        fields: [
          text("kicker", "Opening label"),
          text("hintScroll", "Scroll hint"),
          text("hintDesktop", "Hint on computers"),
          text("hintPhone", "Hint on phones"),
          text("modelNote", "Text under each 3D model"),
          text("endText", "Label in the last room"),
          text("exitWord", "Exit sign"),
        ],
      },
      { title: "Rooms", fields: [items("rooms", "Rooms", "Room", [text("name", "Name", required), text("title", "Room title", required)], { fixed: true })] },
      { title: "Photographs", fields: [items("photos", "Photographs", "Photograph", [text("title", "Title", required), text("note", "Description")], { fixed: true })] },
    ],
  },
  {
    slug: "skills",
    label: "Skills",
    path: "/skills",
    text: "Your skills and the toolbox. The apps in the toolbox come from Tools.",
    links: [
      ["/tools", "Edit tools"],
      ["/pages/workflow", "Edit workflow"],
    ],
    groups: [
      {
        title: "Skill set",
        fields: [
          text("heroTitle", "Title", required),
          text("heroAccent", "Title, lime word"),
          text("heroSub", "Subtitle"),
          text("countLabel", "Word after the number"),
          lines("skills", "Skills", { ...required, hint: "One per line. The contact page brief uses this list too." }),
        ],
      },
      {
        title: "Toolbox",
        fields: [
          text("toolsTitle", "Title"),
          text("toolsAccent", "Title, lime word"),
          text("toolsSub", "Subtitle", { wide: true }),
          text("toolsButton", "Button"),
          text("toolsHint", "Hint"),
        ],
      },
    ],
  },
  {
    slug: "resume",
    label: "Resume",
    path: "/resume",
    text: "Your details, education, experience, skills and the CV file.",
    links: [["/pages/certifications", "Edit certifications"]],
    groups: [
      {
        title: "Your details",
        fields: [
          text("name", "Name", required),
          text("fullName", "Full name"),
          text("role", "Role"),
          text("place", "Location"),
          text("email", "Email", { type: "email", ...required }),
          text("phone", "Phone"),
          text("linkedin", "LinkedIn link", { type: "url" }),
          text("behance", "Behance link", { type: "url" }),
          text("label", "Year next to “Resume”"),
          { key: "cvFile", label: "CV file (PDF)", type: "file", wide: true },
        ],
      },
      { title: "Profile", fields: [area("objective", "About you", { hint: BOLD, rows: 7 })] },
      {
        title: "Education",
        fields: [items("education", "Education", "School", [text("school", "School", required), text("short", "Short name"), text("field", "What you study"), text("year", "Year"), text("note", "Text under the year")])],
      },
      {
        title: "Experience",
        fields: [
          items("experience", "Experience", "Job", [
            text("title", "Job title", required),
            text("place", "Company", required),
            text("project", "Project"),
            text("length", "How long"),
            lines("points", "What you did", { hint: `One per line. ${BOLD}` }),
          ]),
        ],
      },
      {
        title: "Volunteering",
        fields: [
          items("volunteering", "Volunteering", "Activity", [
            text("title", "Name", required),
            text("role", "Your role"),
            text("place", "Place", { wide: true }),
            lines("points", "What you did", { hint: `One per line. ${BOLD}` }),
          ]),
        ],
      },
      { title: "Skills", fields: [items("skills", "Skill groups", "Group", [text("group", "Group name", { ...required, wide: true }), lines("items", "Skills")])] },
      { title: "Languages", fields: [items("languages", "Languages", "Language", [text("name", "Language", required), text("level", "Level")])] },
      { title: "Bottom of the page", fields: [text("endTitle", "Title"), text("endAccent", "Title, highlighted words"), area("endText", "Text")] },
    ],
  },
  {
    slug: "contact",
    label: "Contact",
    path: "/contact",
    text: "The notebook, the brief and the ringing phone. The email and social links are in Social links.",
    links: [
      ["/pages/social", "Edit email & links"],
      ["/messages", "Read messages"],
    ],
    groups: [
      {
        title: "Notebook",
        fields: [
          text("coverSmall", "Cover, small word"),
          text("coverBig", "Cover, big word"),
          text("coverHint", "Hint on the cover"),
          text("sentHint", "After a message is sent"),
          text("formTitle", "Form title"),
          text("sendLabel", "Send button"),
          text("nameLabel", "Name label"),
          text("emailLabel", "Email label"),
          text("messageLabel", "Message label"),
        ],
      },
      {
        title: "Brief",
        fields: [
          text("briefKicker", "Small text above"),
          text("briefTitle", "Title"),
          text("briefAccent", "Title, highlighted word"),
          text("briefButton", "Button"),
          lines("briefWhen", "When choices", required),
        ],
      },
      {
        title: "Phone",
        fields: [
          text("callKicker", "Small text above"),
          text("callTitle", "Title"),
          text("callAccent", "Title, highlighted word"),
          text("callPhone", "Phone number"),
          text("callNote", "Text under the number"),
          area("callSub", "Text"),
        ],
      },
    ],
  },
  { slug: "vr", label: "VR", path: "/vr", text: "The button that opens the VR portfolio.", groups: [{ title: "VR door", fields: [text("button", "Button", { ...required, wide: true })] }] },
  {
    slug: "sitemap",
    label: "Sitemap",
    path: "/sitemap",
    text: "The project list on this page updates by itself.",
    groups: [
      { title: "Heading", fields: [text("kicker", "Small text above"), text("title", "Title", required)] },
      {
        title: "Notes under each page",
        fields: [
          text("homeNote", "Home"),
          text("categoriesNote", "Categories"),
          text("galleryNote", "Gallery"),
          text("aboutNote", "About"),
          text("resumeNote", "Resume"),
          text("skillsNote", "Skills"),
          text("blogNote", "Blog"),
          text("contactNote", "Contact"),
        ],
      },
    ],
  },
  {
    slug: "error",
    label: "404 page",
    path: "/blog",
    text: "What people see when a page doesn't exist. Blog opens it too.",
    groups: [
      {
        title: "Message",
        fields: [
          text("title", "Title", required),
          text("sticker", "Sticker"),
          text("text", "Text", { wide: true }),
          text("homeButton", "Home button"),
          text("workButton", "Work button"),
        ],
      },
    ],
  },
  {
    slug: "footer",
    label: "Footer",
    path: "/home",
    text: "The bottom of every page.",
    links: [["/pages/social", "Edit email & links"]],
    groups: [
      {
        title: "Footer",
        fields: [text("line1", "Title, first line"), text("line2", "Title, pink line"), text("credit", "Credit line"), text("sitemapLabel", "Sitemap link")],
      },
    ],
  },
  {
    slug: "services",
    row: "home",
    label: "Services",
    path: "/home",
    text: "The services in the home page title, and the service cards on the About page.",
    groups: [
      { title: "On the home page", fields: [lines("services", "Services", required)] },
      {
        title: "Service cards",
        fields: [
          text("servicesTitle", "Section title", { wide: true }),
          items("serviceCards", "Cards", "Service", [text("title", "Name", { ...required, wide: true }), area("text", "What you offer")], {
            hint: "They show on the About page, under your roles. With no cards, the section stays hidden.",
          }),
        ],
      },
    ],
  },
  {
    slug: "workflow",
    row: "skills",
    label: "Workflow",
    path: "/skills",
    text: "The steps you follow in every project. They show on the Skills page.",
    links: [["/case-studies", "Steps of one project"]],
    groups: [
      {
        title: "How I work",
        fields: [
          text("processTitle", "Title"),
          text("processAccent", "Title, lime word"),
          text("processSub", "Subtitle", { wide: true }),
          items("steps", "Steps", "Step", [text("title", "Name", required), { key: "tone", label: "Colour", type: "select", options: TONES }, area("text", "Text")], { min: 1, max: 8 }),
        ],
      },
    ],
  },
  {
    slug: "certifications",
    label: "Certifications",
    path: "/resume",
    text: "Your certificates and courses. They show on the Resume page. With nothing here, the section stays hidden.",
    groups: [
      {
        title: "Certifications",
        fields: [
          items("items", "Certifications", "Certification", [
            text("name", "Name", required),
            text("issuer", "From", required),
            text("year", "Year"),
            text("link", "Certificate link", { type: "url" }),
            image("image", "Certificate image", { optional: true }),
          ]),
        ],
      },
    ],
  },
  {
    slug: "faq",
    label: "FAQ",
    path: "/contact",
    text: "Questions people ask you. They show on the Contact page. With nothing here, the section stays hidden.",
    groups: [
      { title: "Heading", fields: [text("title", "Title"), text("accent", "Title, highlighted word")] },
      {
        title: "Questions",
        fields: [items("items", "Questions", "Question", [text("question", "Question", { ...required, wide: true }), area("answer", "Answer", required)])],
      },
    ],
  },
  {
    slug: "social",
    row: "footer",
    label: "Social links",
    path: "/contact",
    text: "The email and social links used in the footer and on the Contact page.",
    links: [["/pages/resume", "Edit resume links"]],
    groups: [
      {
        title: "Email & social links",
        fields: [
          text("email", "Email", { type: "email", ...required, wide: true }),
          text("behance", "Behance link", { type: "url", ...required }),
          text("behanceText", "Behance text"),
          text("linkedin", "LinkedIn link", { type: "url", ...required }),
          text("linkedinText", "LinkedIn text"),
        ],
      },
    ],
  },
];

export const findPage = (slug) => SITE_PAGES.find((p) => p.slug === slug);

export const rowOf = (page) => page.row || page.slug;

export const pageContent = (page, saved) => ({ ...(page.defaults || defaults[rowOf(page)]), ...saved });

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

const isEmpty = (v) => (Array.isArray(v) ? !v.some((x) => (typeof x === "string" ? x.trim() : true)) : !String(v ?? "").trim());

function checkFields(fields, data, path, errors) {
  fields.forEach((f) => {
    const id = path ? `${path}.${f.key}` : f.key;
    const v = data[f.key];
    if (f.type === "items") {
      (v || []).forEach((row, i) => checkFields(f.fields, row, `${id}.${i}`, errors));
      return;
    }
    if (f.required && isEmpty(v)) errors[id] = `${f.label} is required.`;
    else if (isEmpty(v)) return;
    else if (f.type === "url" && !/^https?:\/\/\S+$/.test(v.trim())) errors[id] = "Use a full link that starts with https://";
    else if (f.colors && v.some((c) => c.trim() && !HEX.test(c.trim()))) errors[id] = "Write each colour like #ff0a7a.";
    else if (f.type === "email" && !/^\S+@\S+\.\S+$/.test(v.trim())) errors[id] = "This email doesn't look right.";
  });
  return errors;
}

export const checkPage = (page, data) => checkFields(page.groups.flatMap((g) => g.fields), data, "", {});

export function cleanValue(value) {
  if (typeof value === "string") return value.trim();
  if (Array.isArray(value)) return value.map(cleanValue).filter((v) => v !== "");
  if (value && typeof value === "object" && !(value instanceof File)) return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, cleanValue(v)]));
  return value;
}
