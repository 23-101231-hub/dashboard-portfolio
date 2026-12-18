import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import seed from "../data/seed";

// All CRUD for the dashboard lives here. Each function changes one or more
// "tables" the same way the SQL would, so swapping this file for Supabase
// calls later keeps the pages untouched.

const KEY = "fofa-admin-data-v1";
const DataContext = createContext(null);

const clone = (v) => JSON.parse(JSON.stringify(v));
const now = () => new Date().toISOString();
const nextId = (rows) => rows.reduce((m, r) => Math.max(m, r.id), 0) + 1;

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && saved.projects) return saved;
  } catch {
    /* ignore broken data */
  }
  return clone(seed);
}

function log(db, action, entity, entity_id, label) {
  return [
    { id: nextId(db.activity_log), admin_id: 1, action, entity, entity_id, label, created_at: now() },
    ...db.activity_log,
  ].slice(0, 40);
}

export function DataProvider({ children }) {
  const [db, setDb] = useState(load);
  const [toasts, setToasts] = useState([]);
  const toastId = useRef(0);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(db));
    } catch {
      /* storage full: keep working in memory */
    }
  }, [db]);

  const toast = useCallback((message, type = "success") => {
    toastId.current += 1;
    const id = toastId.current;
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3600);
  }, []);

  const dismissToast = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  // ---------- projects ----------
  const saveProjectRows = (d, projectId, toolIds, images) => {
    const project_tools = [
      ...d.project_tools.filter((pt) => pt.project_id !== projectId),
      ...toolIds.map((tool_id) => ({ project_id: projectId, tool_id })),
    ];
    let imgId = nextId(d.project_images);
    const project_images = [
      ...d.project_images.filter((pi) => pi.project_id !== projectId),
      ...images.map((img, i) => ({
        id: img.id || imgId++,
        project_id: projectId,
        image_url: img.image_url,
        alt_text: img.alt_text || "",
        sort_order: i + 1,
      })),
    ];
    return { project_tools, project_images };
  };

  const createProject = useCallback((data, toolIds, images) => {
    let created;
    setDb((d) => {
      const id = nextId(d.projects);
      created = { ...data, id, admin_id: 1, created_at: now(), updated_at: now() };
      const rows = saveProjectRows(d, id, toolIds, images);
      return {
        ...d,
        ...rows,
        projects: [created, ...d.projects],
        activity_log: log(d, data.status === "published" ? "published" : "created", "project", id, data.title),
      };
    });
    return created;
  }, []);

  const updateProject = useCallback((id, data, toolIds, images) => {
    setDb((d) => {
      const before = d.projects.find((p) => p.id === id);
      const action = before && before.status !== data.status && data.status === "published" ? "published" : "edited";
      const rows = saveProjectRows(d, id, toolIds, images);
      return {
        ...d,
        ...rows,
        projects: d.projects.map((p) => (p.id === id ? { ...p, ...data, id, updated_at: now() } : p)),
        activity_log: log(d, action, "project", id, data.title),
      };
    });
  }, []);

  // ON DELETE CASCADE: images and tool links go with the project.
  const deleteProject = useCallback((id) => {
    setDb((d) => {
      const p = d.projects.find((x) => x.id === id);
      return {
        ...d,
        projects: d.projects.filter((x) => x.id !== id),
        project_images: d.project_images.filter((x) => x.project_id !== id),
        project_tools: d.project_tools.filter((x) => x.project_id !== id),
        activity_log: log(d, "deleted", "project", id, p ? p.title : "Project"),
      };
    });
  }, []);

  const setProjectStatus = useCallback((id, status) => {
    setDb((d) => {
      const p = d.projects.find((x) => x.id === id);
      return {
        ...d,
        projects: d.projects.map((x) => (x.id === id ? { ...x, status, updated_at: now() } : x)),
        activity_log: log(d, status === "published" ? "published" : "unpublished", "project", id, p.title),
      };
    });
  }, []);

  // ---------- categories ----------
  const createCategory = useCallback((data) => {
    setDb((d) => {
      const id = nextId(d.categories);
      return {
        ...d,
        categories: [...d.categories, { ...data, id, created_at: now(), updated_at: now() }],
        activity_log: log(d, "created", "category", id, data.name),
      };
    });
  }, []);

  const updateCategory = useCallback((id, data) => {
    setDb((d) => ({
      ...d,
      categories: d.categories.map((c) => (c.id === id ? { ...c, ...data, updated_at: now() } : c)),
      activity_log: log(d, "edited", "category", id, data.name),
    }));
  }, []);

  // ON DELETE RESTRICT: projects must be moved to another category first.
  const deleteCategory = useCallback((id, moveToId) => {
    setDb((d) => {
      const c = d.categories.find((x) => x.id === id);
      const projects = moveToId
        ? d.projects.map((p) => (p.category_id === id ? { ...p, category_id: moveToId, updated_at: now() } : p))
        : d.projects;
      if (projects.some((p) => p.category_id === id)) return d;
      return {
        ...d,
        projects,
        categories: d.categories.filter((x) => x.id !== id),
        activity_log: log(d, "deleted", "category", id, c ? c.name : "Category"),
      };
    });
  }, []);

  // ---------- tools ----------
  const createTool = useCallback((data) => {
    setDb((d) => {
      const id = nextId(d.tools);
      return { ...d, tools: [...d.tools, { ...data, id }], activity_log: log(d, "created", "tool", id, data.name) };
    });
  }, []);

  const updateTool = useCallback((id, data) => {
    setDb((d) => ({
      ...d,
      tools: d.tools.map((t) => (t.id === id ? { ...t, ...data } : t)),
      activity_log: log(d, "edited", "tool", id, data.name),
    }));
  }, []);

  const deleteTool = useCallback((id) => {
    setDb((d) => {
      const t = d.tools.find((x) => x.id === id);
      return {
        ...d,
        tools: d.tools.filter((x) => x.id !== id),
        project_tools: d.project_tools.filter((x) => x.tool_id !== id),
        activity_log: log(d, "deleted", "tool", id, t ? t.name : "Tool"),
      };
    });
  }, []);

  // ---------- contact messages ----------
  const createMessage = useCallback((data) => {
    setDb((d) => {
      const id = nextId(d.contact_messages);
      return {
        ...d,
        contact_messages: [
          { ...data, id, status: "unread", source: "contact_page", admin_id: 1, created_at: now(), read_at: null },
          ...d.contact_messages,
        ],
        activity_log: log(d, "received", "message", id, data.name),
      };
    });
  }, []);

  const setMessageStatus = useCallback((id, status) => {
    setDb((d) => {
      const m = d.contact_messages.find((x) => x.id === id);
      if (!m || m.status === status) return d;
      return {
        ...d,
        contact_messages: d.contact_messages.map((x) =>
          x.id === id ? { ...x, status, read_at: status === "unread" ? null : x.read_at || now() } : x
        ),
        activity_log: status === "read" ? d.activity_log : log(d, status === "archived" ? "archived" : "marked unread", "message", id, m.name),
      };
    });
  }, []);

  const deleteMessage = useCallback((id) => {
    setDb((d) => {
      const m = d.contact_messages.find((x) => x.id === id);
      return {
        ...d,
        contact_messages: d.contact_messages.filter((x) => x.id !== id),
        activity_log: log(d, "deleted", "message", id, m ? m.name : "Message"),
      };
    });
  }, []);

  // ---------- admin ----------
  const updateAdmin = useCallback((data) => {
    setDb((d) => ({ ...d, admins: d.admins.map((a) => (a.id === 1 ? { ...a, ...data } : a)) }));
  }, []);

  const resetData = useCallback(() => setDb(clone(seed)), []);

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
      admin: db.admins[0],
      categoryById,
      toolById,
      toolsFor,
      imagesFor,
      projectCount,
      unread,
      toasts,
      toast,
      dismissToast,
      createProject,
      updateProject,
      deleteProject,
      setProjectStatus,
      createCategory,
      updateCategory,
      deleteCategory,
      createTool,
      updateTool,
      deleteTool,
      createMessage,
      setMessageStatus,
      deleteMessage,
      updateAdmin,
      resetData,
    };
  }, [
    db, toasts, toast, dismissToast, createProject, updateProject, deleteProject, setProjectStatus,
    createCategory, updateCategory, deleteCategory, createTool, updateTool, deleteTool,
    createMessage, setMessageStatus, deleteMessage, updateAdmin, resetData,
  ]);

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  return useContext(DataContext);
}
