// Demo data that mirrors the database tables one-to-one.
// Every array below is one table; every object is one row.
// The content is taken from the live portfolio (faridarashad.com).

const SITE = "https://faridarashad.com";

export const admins = [
  {
    id: 1,
    full_name: "Farida Rashad",
    email: "faridahu8@gmail.com",
    role: "Super Admin",
    created_at: "2026-01-04T10:00:00Z",
  },
];

export const categories = [
  {
    id: 1,
    name: "UX/UI",
    slug: "ux-ui",
    description: "Websites, mobile apps, smart TV and smart watch interfaces designed in Figma.",
    created_at: "2026-01-04T10:10:00Z",
    updated_at: "2026-01-04T10:10:00Z",
  },
  {
    id: 2,
    name: "Branding",
    slug: "branding",
    description: "Visual identities applied to real things: posters, merch and print.",
    created_at: "2026-01-04T10:12:00Z",
    updated_at: "2026-01-04T10:12:00Z",
  },
  {
    id: 3,
    name: "Photography",
    slug: "photography",
    description: "Portrait, street and product photography, edited in Photoshop.",
    created_at: "2026-01-04T10:14:00Z",
    updated_at: "2026-01-04T10:14:00Z",
  },
  {
    id: 4,
    name: "3D Modelling",
    slug: "3d-modelling",
    description: "Objects and spaces modelled, textured and rendered in Blender.",
    created_at: "2026-01-04T10:16:00Z",
    updated_at: "2026-01-04T10:16:00Z",
  },
];

export const tools = [
  { id: 1, name: "Figma", slug: "figma", use_case: "UX/UI & prototypes", color: "#a259ff" },
  { id: 2, name: "Photoshop", slug: "photoshop", use_case: "Photo editing & design", color: "#31a8ff" },
  { id: 3, name: "Illustrator", slug: "illustrator", use_case: "Logos & illustrations", color: "#ff9a00" },
  { id: 4, name: "After Effects", slug: "after-effects", use_case: "Motion", color: "#9999ff" },
  { id: 5, name: "Premiere", slug: "premiere", use_case: "Video editing", color: "#9999ff" },
  { id: 6, name: "CapCut", slug: "capcut", use_case: "Reels", color: "#ffffff" },
  { id: 7, name: "VS Code", slug: "vs-code", use_case: "Writing code", color: "#0098ff" },
  { id: 8, name: "React", slug: "react", use_case: "Building websites", color: "#61dafb" },
  { id: 9, name: "Blender", slug: "blender", use_case: "3D modelling", color: "#f5792a" },
];

// [id, title, slug, site path, category_id, platform, tagline, description, thumbnail, updated_at]
const P = [
  [1, "Burger House", "burger-house", "1", 1, "Website", "See it. Feel it. Crave it. Order it.",
    "A website for Burger House, a burger restaurant. The home page puts a single burger in the spotlight on a black table and invites the visitor to click and see what's inside.",
    "1.jpg", "2026-12-14T16:20:00Z"],
  [2, "APEX Cairo 2026", "apex-cairo-2026", "2", 1, "Website", "Egypt's bakery & confectionery exhibition, online.",
    "A website for APEX Cairo 2026, an exhibition for bakery, confectionery, food processing and packaging at the Cairo International Convention Center. Visitors can discover exhibitors, explore booth locations and book their visit.",
    "2.jpg", "2026-12-12T11:05:00Z"],
  [3, "Khaliji Store", "khaliji-store", "3", 1, "Website (e-commerce)", "A perfume store where the page wears the scent's colour.",
    "An online store for Khaliji Store, a perfume shop. The hero slider shows one best-selling perfume at a time with its top, heart and base notes: Balas Rose in deep red, and Blue Lavern in teal.",
    "3.jpg", "2026-12-10T09:40:00Z"],
  [4, "El Andaleeb", "el-andaleeb", "5", 1, "Website", "A website for the Dark-Skinned Nightingale.",
    "A tribute website for Abdel Halim Hafez, known as El Andaleeb El Asmar. It has pages for his songs, films, his journey and photos, and a music player at the top.",
    "5.jpg", "2026-12-06T18:30:00Z"],
  [5, "ASCC Charity", "ascc-charity", "7", 1, "Website", "A small act from you can change a life today.",
    "A website for ASCC, a charity. The home page speaks in English and Arabic, shows a real moment with children, and has two clear ways to help: donate or volunteer.",
    "7.jpg", "2026-12-02T13:15:00Z"],
  [6, "Castle Rescue Quest", "castle-rescue-quest", "8", 1, "Web game", "Four heroes, one castle, one rescue.",
    "The start screen of Castle Rescue Quest, a game where four heroes set out to a purple castle on a rescue mission. Settings and sound sit in the corner and the Play button waits at the bottom.",
    "8.jpg", "2026-11-27T10:00:00Z"],
  [7, "White - McLaren", "white-mclaren", "11", 1, "Website", "Letters as tall as the car is fast.",
    "A website for White, a car showroom. The hero shows a teal McLaren in front of its own name, written in huge tall letters, with pages for models, about, contact and a gallery.",
    "11.jpg", "2026-11-22T15:45:00Z"],
  [8, "Sauce", "sauce", "16", 1, "Website", "It's getting saucy!",
    "A website for Sauce, a fast-food restaurant: burgers, fried chicken, noodles and dips. There's a menu, table reservation and login.",
    "16.jpg", "2026-11-18T12:10:00Z"],
  [9, "Bakery App", "bakery-app", "bakery-app", 1, "Mobile app (iOS & Android)", "Fresh bakeries, in your pocket.",
    "The onboarding of a bakery app: an almond croissant, cut open with honey, falls across a cream screen, then a deep red wave carries the message and invites you to book a visit and explore the booths.",
    "d-bakery.jpg", "2026-11-12T09:20:00Z"],
  [10, "Kobayet Erq Sous", "kobayet-erq-sous", "erq-sous-game", 1, "Mobile game", "A cold cup of Erq Sous in Khan el-Khalili.",
    "The start screen of Kobayet Erq Sous, a mobile game. An Erq Sous seller in a fez stands in a lantern-lit street in Khan el-Khalili at night, holding up a cup, with two buttons: let's go and how to play.",
    "d-erqsous.jpg", "2026-11-06T17:00:00Z"],
  [11, "University App", "university-app", "university-app", 1, "Mobile app", "Your campus, one sign-in away.",
    "The sign-in screen of a university app. An illustrated purple campus fills the top, and a wave reveals the form: Sign in and Sign up tabs, email and password, and options to create an account or continue as a guest.",
    "d-uni.jpg", "2026-10-30T11:30:00Z"],
  [12, "Smart TV", "smart-tv", "smart-tv", 1, "Smart TV", "Everything you watch and listen to, on one screen.",
    "An interface for a smart TV: a home screen that greets you by name with recent shows, the weather and connected devices; a music player with album covers in a carousel; series and movies pages; and a song list.",
    "d-tv.jpg", "2026-10-24T14:00:00Z"],
  [13, "Smart Watch", "smart-watch", "smart-watch", 1, "Smart watch", "Small screen, big ideas.",
    "An interface for a smart watch: an app grid, a notifications list, a round menu you swipe through, and two watch faces, one with heart rate and steps and one minimal with the date.",
    "d-watch.jpg", "2026-10-18T10:45:00Z"],
  [14, "Dahab - Poster 02", "dahab-poster-02", "dahab-poster-2", 2, "Poster", "Dahab, painted.",
    "A travel poster for Dahab in South Sinai: the red mountains, the blue sea and the sky, with the name in English and Arabic. Shown framed on a wall.",
    "b2.jpg", "2026-10-11T16:30:00Z"],
  [15, "Dahab - Mug", "dahab-mug", "dahab-mug", 2, "Merch", "The Red Sea, on your morning coffee.",
    "A mug for the Dahab set: a simple mark that works on a small object and feels like the sea, matching the Dahab poster.",
    "b3.jpg", "2026-10-05T12:00:00Z"],
  [16, "Farida's Floral - Business Cards (Green)", "floral-cards-green", "floral-cards-green", 2, "Print", "Elegant like the flowers.",
    "Business cards for Farida's Floral Decoration: an F monogram in a soft frame on a dark olive front, with the contact details and a QR code on a light back.",
    "b10.jpg", "2026-09-28T09:10:00Z"],
  [17, "Farida's Floral - Business Cards (Pink)", "floral-cards-pink", "floral-cards-pink", 2, "Print", "The same brand, in blush.",
    "The same card, the same monogram and the same layout in dusty rose instead of olive: a softer version of the Farida's Floral identity.",
    "b11.jpg", "2026-09-22T15:20:00Z"],
  [18, "Land Design Group Booth", "land-design-booth", "land-design-booth", 4, "Exhibition booth", "A booth that bends like wood.",
    "A 3D model of an exhibition booth for Land Design Group. A curved wooden shell wraps around a small lounge with two rounded leather armchairs and a round table, and two branded counters stand at the entrance.",
    "d-booth.jpg", "2026-09-14T13:40:00Z"],
  [19, "Perfume Bottle", "perfume-bottle", "perfume-bottle", 4, "Product render", "Glass, light and a little pink.",
    "A 3D render of a perfume bottle: thick clear glass, pink perfume inside and a red cap, on a white table by a window with plants.",
    "d-perfume.jpg", "2026-09-06T11:00:00Z"],
  [20, "Drone", "drone", "drone", 4, "Product model", "Four propellers, one clean shape.",
    "A 3D model of a drone: a clear, balanced shape shown in a clean studio shot, with a brand mark on the product.",
    "d-drone.jpg", "2026-08-29T10:30:00Z"],
  [21, "Village Lane", "photo-village-lane", "photo-village-lane", 3, "Photography", "Street photography.",
    "A quiet village lane photographed in soft daylight.", "photo1.jpg", "2026-08-20T08:00:00Z"],
  [22, "Black Headscarf", "photo-black-headscarf", "photo-black-headscarf", 3, "Photography", "Portrait photography.",
    "A portrait in a black headscarf, shot with natural light.", "photo2.jpg", "2026-08-14T08:00:00Z"],
  [23, "Pink Coat", "photo-pink-coat", "photo-pink-coat", 3, "Photography", "Portrait photography.",
    "A portrait in a pink coat, edited to keep the colour bold.", "photo3.jpg", "2026-08-08T08:00:00Z"],
  [24, "Strawberry Splash", "photo-strawberry-splash", "photo-strawberry-splash", 3, "Photography", "Product photography.",
    "A product shot of strawberries caught mid-splash.", "photo4.jpg", "2026-08-01T08:00:00Z"],
];

const caseStudy = new Set(["1", "2", "3", "5", "7", "8", "11", "16"]);

export const projects = P.map(([id, title, slug, path, category_id, platform, tagline, description, thumb, updated_at]) => {
  const created = new Date(new Date(updated_at).getTime() - 1000 * 60 * 60 * 24 * 9).toISOString();
  return {
    id,
    admin_id: 1,
    category_id,
    title,
    slug,
    tagline,
    description,
    platform,
    thumbnail_url: `/projects/${thumb}`,
    live_url: `${SITE}/work/${path}`,
    case_study_url: caseStudy.has(path) || category_id !== 3 ? `${SITE}/work/${path}/case-study` : "",
    status: "published",
    featured: id <= 4,
    created_at: created,
    updated_at,
  };
});

// project_id -> gallery images shown on the project page of the website
const G = {
  1: ["site-1"],
  2: ["site-2"],
  3: ["site-3", "site-4"],
  4: ["site-5"],
  5: ["site-7"],
  6: ["site-8"],
  7: ["site-11"],
  8: ["site-16"],
  9: ["bakery"],
  10: ["erqsous"],
  11: ["uni"],
  12: ["tv-1", "tv-2", "tv-3", "tv-4", "tv-5"],
  13: ["watch-1", "watch-2", "watch-3", "watch-4", "watch-5"],
  14: ["brand-b2"],
  15: ["brand-b3"],
  16: ["brand-b10"],
  17: ["brand-b11"],
  18: ["booth-1", "booth-2", "booth-3", "booth-4", "booth-5"],
  19: ["perfume"],
  20: ["drone"],
};

let imageId = 0;
export const project_images = [];
Object.entries(G).forEach(([pid, list]) => {
  const project = projects.find((p) => p.id === Number(pid));
  list.forEach((name, i) => {
    imageId += 1;
    project_images.push({
      id: imageId,
      project_id: project.id,
      image_url: `/projects/gallery/${name}.jpg`,
      alt_text: `${project.title} - image ${i + 1}`,
      sort_order: i + 1,
    });
  });
});
[21, 22, 23, 24].forEach((pid, i) => {
  const project = projects.find((p) => p.id === pid);
  imageId += 1;
  project_images.push({
    id: imageId,
    project_id: pid,
    image_url: `/projects/photo${i + 1}.jpg`,
    alt_text: project.title,
    sort_order: 1,
  });
});

// Tools per category, the same defaults the website shows on each case study
const TOOLS_BY_CATEGORY = { 1: [1], 2: [3, 2], 3: [2], 4: [9] };
const EXTRA = { 6: [7, 8], 8: [7] };

export const project_tools = [];
projects.forEach((p) => {
  [...TOOLS_BY_CATEGORY[p.category_id], ...(EXTRA[p.id] || [])].forEach((tool_id) => {
    project_tools.push({ project_id: p.id, tool_id });
  });
});

export const contact_messages = [
  {
    id: 1,
    name: "Nour Hassan",
    email: "nour.hassan@gmail.com",
    message:
      "Hi Farida, I'm opening a small specialty café in Zamalek in February and I need a full brand identity: logo, menu, cups and the signage. I loved the Dahab set. Are you available for a call this week?",
    status: "unread",
    source: "contact_page",
    admin_id: 1,
    created_at: "2026-12-17T19:42:00Z",
    read_at: null,
  },
  {
    id: 2,
    name: "Omar Khaled",
    email: "omar.khaled@nilecode.io",
    message:
      "Hello! We're a small team building a booking app for clinics in Cairo. We have the flows ready and need someone for the UI and a clickable Figma prototype. Your University App is very close to the style we want.",
    status: "unread",
    source: "contact_page",
    admin_id: 1,
    created_at: "2026-12-16T11:08:00Z",
    read_at: null,
  },
  {
    id: 3,
    name: "Mariam Adel",
    email: "mariam.adel@outlook.com",
    message:
      "Hi, I saw your Pink Coat portrait and I'd love to book an editorial portrait session for my clothing brand's winter lookbook. Around 15 looks, outdoors if possible.",
    status: "read",
    source: "contact_page",
    admin_id: 1,
    created_at: "2026-12-14T15:30:00Z",
    read_at: "2026-12-14T18:02:00Z",
  },
  {
    id: 4,
    name: "Youssef Samir",
    email: "y.samir@landdesign.eg",
    message:
      "Farida, the booth renders were a hit at the exhibition. We have two more booths for APEX next year and want the same curved wood look. Can you send your rates?",
    status: "read",
    source: "contact_page",
    admin_id: 1,
    created_at: "2026-12-09T10:15:00Z",
    read_at: "2026-12-09T12:40:00Z",
  },
  {
    id: 5,
    name: "Salma Mostafa",
    email: "salma.mostafa@gmail.com",
    message:
      "Hi! I'm a design student and your portfolio is so inspiring. Which course did you take to learn Blender? Thank you!",
    status: "archived",
    source: "contact_page",
    admin_id: 1,
    created_at: "2026-11-30T21:05:00Z",
    read_at: "2026-12-01T09:00:00Z",
  },
  {
    id: 6,
    name: "Karim Fathy",
    email: "karim@saucegrill.com",
    message:
      "Hey Farida, we want to add online ordering to the Sauce website: cart, checkout and order tracking. Can we meet next week to talk about phase 2?",
    status: "read",
    source: "contact_page",
    admin_id: 1,
    created_at: "2026-11-25T13:50:00Z",
    read_at: "2026-11-25T16:20:00Z",
  },
];

// Optional table: an audit log that feeds "Recent activity".
export const activity_log = [
  { id: 1, admin_id: 1, action: "updated", entity: "project", entity_id: 1, label: "Burger House", created_at: "2026-12-14T16:20:00Z" },
  { id: 2, admin_id: 1, action: "published", entity: "project", entity_id: 2, label: "APEX Cairo 2026", created_at: "2026-12-12T11:05:00Z" },
  { id: 3, admin_id: 1, action: "edited", entity: "project", entity_id: 3, label: "Khaliji Store", created_at: "2026-12-10T09:40:00Z" },
  { id: 4, admin_id: 1, action: "archived", entity: "message", entity_id: 5, label: "Salma Mostafa", created_at: "2026-12-01T09:00:00Z" },
];

const seed = {
  admins,
  categories,
  tools,
  projects,
  project_images,
  project_tools,
  contact_messages,
  activity_log,
};

export default seed;
