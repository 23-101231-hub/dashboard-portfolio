import { useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import PageHeader from "../../components/pageHeader/PageHeader";
import Panel from "../../components/panel/Panel";
import ImagePicker from "../../components/imagePicker/ImagePicker";
import { ConfirmDialog } from "../../components/modal/Modal";
import { IconArrowLeft, IconCheck, IconTrash, IconX, IconFile } from "../../components/icons/Icons";
import { useData } from "../../context/DataContext";
import { formatDateTime, isUrl, slugify, siteSlug } from "../../utils/format";
import ErrorPage from "../ErrorPage/ErrorPage";
import { WORK_TABS, workTab } from "../../data/workTabs";
import "./ProjectFormPage.css";

const EMPTY = {
  title: "",
  slug: "",
  tagline: "",
  description: "",
  category_id: "",
  platform: "",
  thumbnail_url: "",
  live_url: "",
  case_study_url: "",
  status: "draft",
  featured: false,
};

function validate(form, toolIds, projects, id, needsTab) {
  const e = {};
  if (!form.title.trim()) e.title = "Give the project a title.";
  else if (form.title.trim().length < 2) e.title = "The title is too short.";
  if (!form.slug) e.slug = "The slug is needed for the project's URL.";
  else if (projects.some((p) => p.slug === form.slug && p.id !== id)) e.slug = "Another project already uses this slug.";
  if (!form.category_id) e.category_id = "Choose a category.";
  if (needsTab && !form.platform.trim()) e.platform = "Choose where it shows on the Work page.";
  if (form.description.trim().length < 20) e.description = "Write at least 20 characters about the project.";
  if (!form.thumbnail_url) e.thumbnail_url = "Add a thumbnail image.";
  if (toolIds.length === 0) e.tools = "Pick at least one tool.";
  if (!isUrl(form.live_url)) e.live_url = "Enter a full link, like https://faridarashad.com/work/…";
  if (!isUrl(form.case_study_url)) e.case_study_url = "Enter a full link that starts with https://";
  return e;
}

export default function ProjectFormPage() {
  const { id } = useParams();
  return <ProjectForm key={id || "new"} editId={id || null} />;
}

function ProjectForm({ editId }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const thenCase = !editId && params.has("case-study");
  const { db, toolsFor, imagesFor, createProject, updateProject, deleteProject, toast } = useData();
  const existing = editId ? db.projects.find((p) => p.id === editId) : null;

  const [form, setForm] = useState(() => (existing ? { ...EMPTY, ...existing, category_id: String(existing.category_id) } : EMPTY));
  const [toolIds, setToolIds] = useState(() => (existing ? toolsFor(existing.id).map((t) => t.id) : []));
  const [images, setImages] = useState(() => (existing ? imagesFor(existing.id) : []));
  const [slugTouched, setSlugTouched] = useState(!!existing);
  const [errors, setErrors] = useState({});
  const [tried, setTried] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [saving, setSaving] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const formRef = useRef(null);

  const hasTabs = db.categories.find((c) => c.id === form.category_id)?.slug === "ux-ui";
  const tab = workTab(form.platform);

  const liveErrors = useMemo(() => (tried ? validate(form, toolIds, db.projects, editId, hasTabs) : {}), [tried, form, toolIds, db.projects, editId, hasTabs]);
  const shown = tried ? liveErrors : errors;

  if (editId && !existing) return leaving ? null : <ErrorPage message="This project doesn't exist or was deleted." />;

  const set = (key) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((f) => {
      const next = { ...f, [key]: value };
      if (key === "title" && !slugTouched) next.slug = slugify(value);
      return next;
    });
  };

  const toggleTool = (id) => setToolIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(form, toolIds, db.projects, editId, hasTabs);
    setTried(true);
    setErrors(found);
    const count = Object.keys(found).length;
    if (count) {
      toast(`Please fix ${count} field${count > 1 ? "s" : ""} before saving.`, "error");
      setTimeout(() => formRef.current?.querySelector(".is-invalid, .field__error")?.scrollIntoView({ behavior: "smooth", block: "center" }), 0);
      return;
    }
    const data = {
      ...form,
      title: form.title.trim(),
      tagline: form.tagline.trim(),
      description: form.description.trim(),
      category_id: form.category_id,
      platform: hasTabs ? tab : form.platform.trim(),
    };
    delete data.id;
    setSaving(true);
    try {
      if (existing) {
        await updateProject(existing.id, data, toolIds, images);
        toast(`"${data.title}" was updated.`);
      } else {
        await createProject(data, toolIds, images);
        toast(`"${data.title}" was added${data.status === "published" ? " and published" : " as a draft"}.`);
      }
      navigate(thenCase ? `/case-studies/${siteSlug(data)}` : "/projects");
    } catch {
      setSaving(false);
    }
  };

  const doDelete = async () => {
    const title = existing.title;
    setLeaving(true);
    try {
      await deleteProject(existing.id);
      toast(`"${title}" was deleted with its images and tool links.`);
      navigate("/projects");
    } catch {
      setLeaving(false);
      setConfirmDelete(false);
    }
  };

  const err = (key) => shown[key] && <p className="field__error">{shown[key]}</p>;
  const cls = (base, key) => `${base} ${shown[key] ? "is-invalid" : ""}`;

  return (
    <div className="pform-page">
      <Link to="/projects" className="link-btn pform-page__back">
        <IconArrowLeft /> Back to projects
      </Link>
      <PageHeader
        eyebrow={existing ? "Update record" : "Create record"}
        title={existing ? "Edit project" : "Add new project"}
        text={
          existing
            ? `Editing "${existing.title}" · last updated ${formatDateTime(existing.updated_at)}`
            : thenCase
              ? "Fill in the details and save. The case study opens next."
              : "Fill in the details. Published projects appear on faridarashad.com."
        }
      >
        {existing && (
          <Link to={`/case-studies/${siteSlug(existing)}`} className="btn">
            <IconFile /> Case study
          </Link>
        )}
      </PageHeader>

      <form className="pform" onSubmit={submit} noValidate ref={formRef}>
        <div className="pform__main">
          <Panel title="Project details">
            <div className="pform__grid">
              <div className="field pform__wide">
                <label className="field__label" htmlFor="title">
                  Project title <b>*</b>
                </label>
                <input id="title" className={cls("input", "title")} value={form.title} onChange={set("title")} placeholder="e.g. Burger House" />
                {err("title")}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="slug">
                  Slug <b>*</b>
                </label>
                <input
                  id="slug"
                  className={cls("input", "slug")}
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setForm((f) => ({ ...f, slug: slugify(e.target.value) }));
                  }}
                  placeholder="burger-house"
                />
                {err("slug") || <p className="field__hint">faridarashad.com/work/{form.slug || "…"}</p>}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="category">
                  Category <b>*</b>
                </label>
                <select id="category" className={cls("select", "category_id")} value={form.category_id} onChange={set("category_id")}>
                  <option value="">Choose a category</option>
                  {db.categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                {err("category_id")}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="platform">
                  {hasTabs ? (
                    <>
                      Tab on the Work page <b>*</b>
                    </>
                  ) : (
                    "Platform / type"
                  )}
                </label>
                {hasTabs ? (
                  <select id="platform" className={cls("select", "platform")} value={tab} onChange={set("platform")}>
                    <option value="">Choose a tab</option>
                    {tab && !WORK_TABS.includes(tab) && <option value={tab}>{tab}</option>}
                    {WORK_TABS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input id="platform" className="input" value={form.platform} onChange={set("platform")} placeholder="Poster, Print, Product render…" />
                )}
                {err("platform")}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="tagline">
                  Tagline
                </label>
                <input id="tagline" className="input" value={form.tagline} onChange={set("tagline")} placeholder="See it. Feel it. Crave it." />
              </div>

              <div className="field pform__wide">
                <label className="field__label" htmlFor="description">
                  Description <b>*</b>
                </label>
                <textarea
                  id="description"
                  className={cls("textarea", "description")}
                  value={form.description}
                  onChange={set("description")}
                  placeholder="What is the project, who is it for and what did you design?"
                  rows={5}
                />
                <div className="pform__row-between">
                  {err("description") || <span />}
                  <span className="field__hint">{form.description.trim().length} characters</span>
                </div>
              </div>
            </div>
          </Panel>

          <Panel title="Project links">
            <div className="pform__grid">
              <div className="field">
                <label className="field__label" htmlFor="live">
                  Live page URL
                </label>
                <input id="live" type="url" className={cls("input", "live_url")} value={form.live_url} onChange={set("live_url")} placeholder="https://faridarashad.com/work/…" />
                {err("live_url")}
              </div>
              <div className="field">
                <label className="field__label" htmlFor="case">
                  Case study URL
                </label>
                <input id="case" type="url" className={cls("input", "case_study_url")} value={form.case_study_url} onChange={set("case_study_url")} placeholder="https://faridarashad.com/work/…/case-study" />
                {err("case_study_url")}
              </div>
            </div>
          </Panel>

          <Panel title={`Project images · ${images.length}`}>
            <p className="pform__note">Saved in the project_images table, in this order. They show in the project&apos;s gallery on the website.</p>
            <div className="pform__gallery">
              {images.map((img, i) => (
                <figure key={img.id || img.image_url + i} className="pform__gimg">
                  <img src={img.image_url} alt={img.alt_text} />
                  <span className="pform__gnum">{i + 1}</span>
                  <button
                    type="button"
                    className="icon-btn icon-btn--sm icon-btn--danger"
                    onClick={() => setImages((list) => list.filter((_, x) => x !== i))}
                    aria-label={`Remove image ${i + 1}`}
                  >
                    <IconX />
                  </button>
                </figure>
              ))}
              <div className="pform__gadd">
                <ImagePicker
                  compact
                  label="Add image"
                  onPick={(url) =>
                    setImages((list) => [...list, { image_url: url, alt_text: `${form.title || "Project"} - image ${list.length + 1}` }])
                  }
                />
              </div>
            </div>
          </Panel>
        </div>

        <aside className="pform__side">
          <Panel title="Publish">
            <div className="pform__status" role="radiogroup" aria-label="Publication status">
              {["published", "draft"].map((s) => (
                <label key={s} className={`pform__radio ${form.status === s ? "is-on" : ""}`}>
                  <input type="radio" name="status" value={s} checked={form.status === s} onChange={set("status")} />
                  <span className="pform__dot" />
                  <span>
                    <strong>{s === "published" ? "Published" : "Draft"}</strong>
                    <small>{s === "published" ? "Visible on the website" : "Only you can see it"}</small>
                  </span>
                </label>
              ))}
            </div>
            <label className="pform__check">
              <input type="checkbox" checked={form.featured} onChange={set("featured")} />
              <span className="pform__box">
                <IconCheck />
              </span>
              Feature on the home page
            </label>
            <div className="pform__save">
              <button type="submit" className="btn btn--primary" disabled={saving}>
                <IconCheck /> {saving ? "Saving…" : existing ? "Save changes" : "Save project"}
              </button>
              <Link to="/projects" className="btn">
                Cancel
              </Link>
            </div>
          </Panel>

          <Panel title="Thumbnail *">
            <div className="pform__thumb">
              <ImagePicker
                value={form.thumbnail_url}
                invalid={!!shown.thumbnail_url}
                onPick={(url) => setForm((f) => ({ ...f, thumbnail_url: url }))}
                onClear={() => setForm((f) => ({ ...f, thumbnail_url: "" }))}
              />
              {err("thumbnail_url")}
            </div>
          </Panel>

          <Panel title="Tools used *">
            <p className="pform__note">Each selected tool becomes a row in project_tools.</p>
            <div className="pform__tools">
              {db.tools.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`pform__tool ${toolIds.includes(t.id) ? "is-on" : ""}`}
                  aria-pressed={toolIds.includes(t.id)}
                  onClick={() => toggleTool(t.id)}
                >
                  {toolIds.includes(t.id) && <IconCheck />}
                  {t.name}
                </button>
              ))}
            </div>
            {err("tools")}
          </Panel>

          {existing && (
            <Panel title="Danger zone" className="pform__danger">
              <p className="pform__note">Deleting also removes this project&apos;s images and tool links.</p>
              <button type="button" className="btn pform__del" onClick={() => setConfirmDelete(true)}>
                <IconTrash /> Delete project
              </button>
            </Panel>
          )}
        </aside>
      </form>

      {existing && (
        <ConfirmDialog
          open={confirmDelete}
          title="Delete this project?"
          confirmLabel="Yes, delete project"
          onClose={() => setConfirmDelete(false)}
          onConfirm={doDelete}
          disabled={leaving}
        >
          <p>
            <strong>{existing.title}</strong> and its {imagesFor(existing.id).length} image(s) and {toolsFor(existing.id).length} tool link(s)
            will be deleted. This can&apos;t be undone.
          </p>
        </ConfirmDialog>
      )}
    </div>
  );
}
