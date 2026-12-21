import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import Loader from "../components/loader/Loader";
import { friendlyError, imageUrl, supabase, uploadFile, uploadImage } from "../utils/supabase";
import { findPage, pageContent } from "../data/sitePages";
import { useAuth } from "./AuthContext";

const DataContext = createContext(null);

const EMPTY = {
  categories: [],
  tools: [],
  projects: [],
  project_images: [],
  project_tools: [],
  contact_messages: [],
  activity_log: [],
  site_pages: [],
  pagesMissing: false,
};

const LAYOUT = { "ux-ui": "ux-ui", branding: "branding", photography: "photography", "3d-modelling": "3d" };

const mapCategory = (c) => ({ ...c, id: c.category_id, updated_at: c.updated_at || c.created_at });
const mapTool = (t) => ({ ...t, id: t.tool_id });
const mapProject = (p) => ({
  ...p,
  id: p.project_id,
  tagline: p.short_description || "",
  description: p.description || "",
  platform: p.project_type === "general" ? "" : p.project_type || "",
  featured: p.is_featured,
  thumbnail_url: imageUrl(p.thumbnail_path),
  live_url: p.live_url || "",
  case_study_url: p.case_study_url || "",
});
const mapImage = (i) => ({ ...i, id: i.image_id, image_url: imageUrl(i.image_path), sort_order: i.display_order });
const mapMessage = (m) => ({ ...m, id: m.message_id, name: m.sender_name, email: m.sender_email });
const mapActivity = (a) => ({ ...a, id: a.activity_id });

function must({ data, error }) {
  if (error) throw error;
  return data;
}

async function fetchAll() {
  const [categories, tools, projects, images, links, messages, activity, pages] = await Promise.all([
    supabase.from("categories").select("*").order("display_order"),
    supabase.from("tools").select("*").order("name"),
    supabase.from("projects").select("*").order("display_order"),
    supabase.from("project_images").select("*").order("display_order"),
    supabase.from("project_tools").select("*"),
    supabase.from("contact_messages").select("*").order("created_at", { ascending: false }),
    supabase.from("activity_log").select("*").order("created_at", { ascending: false }).limit(40),
    supabase.from("site_pages").select("*"),
  ]);
  const pagesMissing = ["PGRST205", "42P01"].includes(pages.error?.code);
  if (pages.error && !pagesMissing) throw pages.error;
  return {
    categories: must(categories).map(mapCategory),
    tools: must(tools).map(mapTool),
    projects: must(projects).map(mapProject),
    project_images: must(images).map(mapImage),
    project_tools: must(links),
    contact_messages: must(messages).map(mapMessage),
    activity_log: activity.error ? [] : activity.data.map(mapActivity),
    site_pages: pages.data || [],
    pagesMissing,
  };
}

const storedPath = async (url, folder) => {
  if (!url) return null;
  if (url.startsWith("data:")) return uploadImage(url, folder);
  const marker = "/storage/v1/object/public/portfolio/";
  if (url.includes(marker)) return url.split(marker)[1];
  return url.replace(/^\//, "");
};

async function storeUploads(value, folder) {
  if (value instanceof File) return uploadFile(value, folder, "pdf");
  if (typeof value === "string") return value.startsWith("data:image/") ? uploadImage(value, folder) : value;
  if (Array.isArray(value)) return Promise.all(value.map((v) => storeUploads(v, folder)));
  if (value && typeof value === "object") {
    const pairs = await Promise.all(Object.entries(value).map(async ([k, v]) => [k, await storeUploads(v, folder)]));
    return Object.fromEntries(pairs);
  }
  return value;
}

async function updateWheel(change) {
  const { data, error } = await supabase.from("site_pages").select("content").eq("slug", "categories").maybeSingle();
  if (error) throw error;
  const content = pageContent(findPage("categories"), data?.content);
  const items = change(content.items);
  if (JSON.stringify(items) === JSON.stringify(content.items)) return;
  must(await supabase.from("site_pages").upsert({ slug: "categories", content: { ...content, items }, updated_at: new Date().toISOString() }));
}

export function DataProvider({ children }) {
  const { admin } = useAuth();
  const [db, setDb] = useState(EMPTY);
  const [status, setStatus] = useState("loading");
  const [loadError, setLoadError] = useState("");
  const [toasts, setToasts] = useState([]);
  const toastId = useRef(0);

  const refresh = useCallback(async () => {
    const next = await fetchAll();
    setDb(next);
    return next;
  }, []);

  const load = useCallback(() => {
    setStatus("loading");
    refresh()
      .then(() => setStatus("ready"))
      .catch((e) => {
        setLoadError(friendlyError(e));
        setStatus("error");
      });
  }, [refresh]);

  useEffect(() => {
    load();
  }, [load]);

  const toast = useCallback((message, type = "success") => {
    toastId.current += 1;
    const id = toastId.current;
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3600);
  }, []);

  const dismissToast = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  const log = useCallback(
    async (action, entity, entity_id, label) => {
      await supabase.from("activity_log").insert({ admin_id: admin.id, action, entity, entity_id, label });
    },
    [admin]
  );

  const run = useCallback(
    async (work) => {
      try {
        await work();
        await refresh();
      } catch (e) {
        toast(friendlyError(e), "error");
        throw e;
      }
    },
    [refresh, toast]
  );

  const projectRow = useCallback(
    async (data) => {
      const category = db.categories.find((c) => c.id === data.category_id);
      const published = data.status === "published";
      return {
        category_id: data.category_id,
        title: data.title,
        slug: data.slug,
        short_description: data.tagline || null,
        description: data.description,
        project_type: data.platform || "general",
        case_study_layout: LAYOUT[category?.slug] || "general",
        thumbnail_path: await storedPath(data.thumbnail_url, data.slug),
        live_url: data.live_url || null,
        case_study_url: data.case_study_url || null,
        status: data.status,
        is_featured: published && !!data.featured,
        published_at: published ? data.published_at || new Date().toISOString() : null,
      };
    },
    [db.categories]
  );

  const saveChildren = async (projectId, slug, toolIds, images) => {
    must(await supabase.from("project_tools").delete().eq("project_id", projectId));
    if (toolIds.length) must(await supabase.from("project_tools").insert(toolIds.map((tool_id) => ({ project_id: projectId, tool_id }))));
    must(await supabase.from("project_images").delete().eq("project_id", projectId));
    if (images.length) {
      const rows = [];
      for (const [i, img] of images.entries()) {
        rows.push({
          project_id: projectId,
          image_path: await storedPath(img.image_path || img.image_url, slug),
          alt_text: img.alt_text || null,
          image_type: "gallery",
          display_order: i + 1,
        });
      }
      must(await supabase.from("project_images").insert(rows));
    }
  };

  const createProject = useCallback(
    (data, toolIds, images) =>
      run(async () => {
        const row = await projectRow(data);
        const created = must(
          await supabase
            .from("projects")
            .insert({ ...row, admin_id: admin.id, display_order: db.projects.length + 1 })
            .select("project_id")
            .single()
        );
        await saveChildren(created.project_id, data.slug, toolIds, images);
        await log(data.status === "published" ? "published" : "created", "project", created.project_id, data.title);
      }),
    [run, projectRow, admin, db.projects.length, log]
  );

  const updateProject = useCallback(
    (id, data, toolIds, images) =>
      run(async () => {
        const before = db.projects.find((p) => p.id === id);
        const row = await projectRow({ ...data, published_at: before?.published_at });
        must(await supabase.from("projects").update(row).eq("project_id", id));
        await saveChildren(id, data.slug, toolIds, images);
        const action = before && before.status !== "published" && data.status === "published" ? "published" : "edited";
        await log(action, "project", id, data.title);
      }),
    [run, projectRow, db.projects, log]
  );

  const deleteProject = useCallback(
    (id) =>
      run(async () => {
        const p = db.projects.find((x) => x.id === id);
        must(await supabase.from("projects").delete().eq("project_id", id));
        await log("deleted", "project", null, p ? p.title : "Project");
      }),
    [run, db.projects, log]
  );

  const createCategory = useCallback(
    (data) =>
      run(async () => {
        const created = must(
          await supabase
            .from("categories")
            .insert({ ...data, display_order: db.categories.length + 1 })
            .select("category_id")
            .single()
        );
        await updateWheel((items) => (items.some((i) => i.category === data.name) ? items : [...items, { name: data.name, category: data.name, group: "" }]));
        await log("created", "category", created.category_id, data.name);
      }),
    [run, db.categories.length, log]
  );

  const updateCategory = useCallback(
    (id, data) =>
      run(async () => {
        const before = db.categories.find((c) => c.id === id)?.name;
        must(await supabase.from("categories").update(data).eq("category_id", id));
        if (before && before !== data.name)
          await updateWheel((items) =>
            items.map((i) => (i.category === before ? { ...i, category: data.name, name: i.name === before ? data.name : i.name } : i))
          );
        await log("edited", "category", id, data.name);
      }),
    [run, db.categories, log]
  );

  const deleteCategory = useCallback(
    (id, moveToId) =>
      run(async () => {
        const c = db.categories.find((x) => x.id === id);
        if (moveToId) must(await supabase.from("projects").update({ category_id: moveToId }).eq("category_id", id));
        must(await supabase.from("categories").delete().eq("category_id", id));
        if (c) await updateWheel((items) => items.filter((i) => i.category !== c.name));
        await log("deleted", "category", null, c ? c.name : "Category");
      }),
    [run, db.categories, log]
  );

  const createTool = useCallback(
    (data) =>
      run(async () => {
        const created = must(await supabase.from("tools").insert(data).select("tool_id").single());
        await log("created", "tool", created.tool_id, data.name);
      }),
    [run, log]
  );

  const updateTool = useCallback(
    (id, data) =>
      run(async () => {
        must(await supabase.from("tools").update(data).eq("tool_id", id));
        await log("edited", "tool", id, data.name);
      }),
    [run, log]
  );

  const deleteTool = useCallback(
    (id) =>
      run(async () => {
        const t = db.tools.find((x) => x.id === id);
        must(await supabase.from("project_tools").delete().eq("tool_id", id));
        must(await supabase.from("tools").delete().eq("tool_id", id));
        await log("deleted", "tool", null, t ? t.name : "Tool");
      }),
    [run, db.tools, log]
  );

  const savePage = useCallback(
    (slug, label, content) =>
      run(async () => {
        const stored = await storeUploads(content, `pages-${slug}`);
        must(await supabase.from("site_pages").upsert({ slug, content: stored, updated_at: new Date().toISOString() }));
        await log("edited", "page", null, label);
      }),
    [run, log]
  );

  const createMessage = useCallback(
    (data) =>
      run(async () => {
        must(
          await supabase.from("contact_messages").insert({
            sender_name: data.name,
            sender_email: data.email,
            subject: `Hello from ${data.name}`,
            message: data.message,
            status: "unread",
          })
        );
      }),
    [run]
  );

  const setMessageStatus = useCallback(
    (id, status) =>
      run(async () => {
        const m = db.contact_messages.find((x) => x.id === id);
        if (!m || m.status === status) return;
        const read_at = status === "unread" ? null : m.read_at || new Date().toISOString();
        must(await supabase.from("contact_messages").update({ status, read_at }).eq("message_id", id));
        if (status !== "read") await log(status === "archived" ? "archived" : "marked unread", "message", id, m.name);
      }),
    [run, db.contact_messages, log]
  );

  const deleteMessage = useCallback(
    (id) =>
      run(async () => {
        const m = db.contact_messages.find((x) => x.id === id);
        must(await supabase.from("contact_messages").delete().eq("message_id", id));
        await log("deleted", "message", null, m ? m.name : "Message");
      }),
    [run, db.contact_messages, log]
  );

  const value = useMemo(() => {
    const categoryById = Object.fromEntries(db.categories.map((c) => [c.id, c]));
    const toolById = Object.fromEntries(db.tools.map((t) => [t.id, t]));
    const toolsFor = (projectId) =>
      db.project_tools.filter((pt) => pt.project_id === projectId).map((pt) => toolById[pt.tool_id]).filter(Boolean);
    const imagesFor = (projectId) =>
      db.project_images.filter((pi) => pi.project_id === projectId).sort((a, b) => a.sort_order - b.sort_order);
    const projectCount = (categoryId) => db.projects.filter((p) => p.category_id === categoryId).length;
    const unread = db.contact_messages.filter((m) => m.status === "unread").length;

    return {
      db,
      admin,
      categoryById,
      toolById,
      toolsFor,
      imagesFor,
      projectCount,
      unread,
      toasts,
      toast,
      dismissToast,
      refresh,
      createProject,
      updateProject,
      deleteProject,
      createCategory,
      updateCategory,
      deleteCategory,
      createTool,
      updateTool,
      deleteTool,
      savePage,
      createMessage,
      setMessageStatus,
      deleteMessage,
    };
  }, [
    db, admin, toasts, toast, dismissToast, refresh, createProject, updateProject, deleteProject,
    createCategory, updateCategory, deleteCategory, createTool, updateTool, deleteTool, savePage,
    createMessage, setMessageStatus, deleteMessage,
  ]);

  if (status === "loading") return <Loader text="Loading your portfolio" />;
  if (status === "error")
    return (
      <Loader text="Couldn't load the data">
        <p className="loader__note">{loadError}</p>
        <button type="button" className="btn btn--primary" onClick={load}>
          Try again
        </button>
      </Loader>
    );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  return useContext(DataContext);
}
