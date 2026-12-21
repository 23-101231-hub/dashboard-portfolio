import { siteSlug } from "../utils/format";
import original from "./caseStudies.json";
import { area, items, lines, text } from "./sitePages";

const EMPTY = {
  tagline: "",
  statement: "",
  platform: "",
  year: "",
  role: "",
  tools: [],
  problem: "",
  goals: [],
  idea: "",
  challenges: [],
  outcome: "",
  palette: [],
  process: [],
};

const cache = new Map();

export function caseStudyPage(project, category) {
  const slug = siteSlug(project);
  const key = `${slug}|${project.title}|${category?.name}`;
  if (cache.has(key)) return cache.get(key);

  const defaults = { ...EMPTY, ...original.categories[category?.name], ...original.cases[slug] };
  const groups = [
    {
      title: "Project page",
      fields: [
        text("statement", "Big sentence", { wide: true, hint: "Put *stars* around each word you want highlighted. Empty uses the problem." }),
        text("tagline", "Tagline", { wide: true, hint: "Used when there is no big sentence and no problem." }),
        text("role", "Your role"),
        text("platform", "Platform"),
        text("year", "Year"),
        lines("tools", "Made with"),
      ],
    },
    {
      title: "Case study",
      fields: [
        area("problem", "The problem", { hint: "The case study opens on the website once this or a challenge is written." }),
        lines("goals", "The plan", { hint: "Your goals, one per line." }),
        area("idea", "The idea", { rows: 5 }),
        area("outcome", "The result"),
      ],
    },
    { title: "Steps", fields: [items("process", "Steps", "Step", [text("title", "Name", { required: true, wide: true }), area("text", "What you did")])] },
    { title: "Challenges", fields: [items("challenges", "Challenges", "Challenge", [area("problem", "Problem", { required: true }), area("solution", "Solution", { required: true })])] },
    { title: "Colours", fields: [lines("palette", "Colours", { colors: true, hint: "One colour code per line, like #ff0a7a." })] },
  ];
  if (defaults.story)
    groups.splice(1, 0, {
      title: "Story",
      fields: [items("story", "Chapters", "Chapter", [text("title", "Title", { required: true, wide: true }), area("text", "Text")], { fixed: true })],
    });

  const page = {
    slug: `case-${slug}`,
    label: project.title,
    eyebrow: "Case study",
    path: `/work/${slug}`,
    text: "Everything written about this project on the website. Its images are in the project itself.",
    links: [
      ["/case-studies", "All case studies"],
      [`/projects/${project.id}/edit`, "Edit project"],
    ],
    defaults,
    groups,
  };
  cache.set(key, page);
  return page;
}

export const isWritten = (content) => Boolean(content.problem?.trim() || content.challenges?.length);
