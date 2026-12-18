import { useState } from "react";
import PageHeader from "../../components/pageHeader/PageHeader";
import Modal, { ConfirmDialog } from "../../components/modal/Modal";
import { IconCheck, IconPencil, IconPlus, IconTrash } from "../../components/icons/Icons";
import { useData } from "../../context/DataContext";
import { slugify } from "../../utils/format";
import "./ToolsPage.css";

function ToolForm({ tool, onClose }) {
  const { db, createTool, updateTool, toast } = useData();
  const [form, setForm] = useState({ name: tool?.name || "", use_case: tool?.use_case || "", color: tool?.color || "#eaff00" });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    if (!name) return setError("Give the tool a name.");
    if (db.tools.some((t) => t.name.toLowerCase() === name.toLowerCase() && t.id !== tool?.id)) return setError("This tool already exists.");
    const data = { ...form, name, slug: slugify(name), use_case: form.use_case.trim() };
    setSaving(true);
    try {
      if (tool) await updateTool(tool.id, data);
      else await createTool(data);
    } catch {
      setSaving(false);
      return null;
    }
    toast(`Tool "${name}" was ${tool ? "updated" : "added"}.`);
    onClose();
    return null;
  };

  return (
    <Modal
      open
      size="sm"
      eyebrow={tool ? "Update tool" : "Create tool"}
      title={tool ? `Edit ${tool.name}` : "Add new tool"}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="tool-form" className="btn btn--primary" disabled={saving}>
            <IconCheck /> {saving ? "Saving…" : tool ? "Save changes" : "Add tool"}
          </button>
        </>
      }
    >
      <form id="tool-form" className="cform" onSubmit={submit} noValidate>
        <div className="field">
          <label className="field__label" htmlFor="t-name">
            Name <b>*</b>
          </label>
          <input
            id="t-name"
            className={`input ${error ? "is-invalid" : ""}`}
            value={form.name}
            onChange={(e) => {
              setError("");
              setForm({ ...form, name: e.target.value });
            }}
            placeholder="e.g. Cinema 4D"
          />
          {error && <p className="field__error">{error}</p>}
        </div>
        <div className="field">
          <label className="field__label" htmlFor="t-use">
            Used for
          </label>
          <input id="t-use" className="input" value={form.use_case} onChange={(e) => setForm({ ...form, use_case: e.target.value })} placeholder="3D motion" />
        </div>
        <div className="field">
          <label className="field__label" htmlFor="t-color">
            Brand colour
          </label>
          <div className="tools-color">
            <input id="t-color" type="color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} />
            <span>{form.color}</span>
          </div>
        </div>
      </form>
    </Modal>
  );
}

export default function ToolsPage() {
  const { db, deleteTool, toast } = useData();
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const uses = (id) => db.project_tools.filter((pt) => pt.tool_id === id).length;

  return (
    <div>
      <PageHeader eyebrow="Software & tech" title="Tools" text="The software and languages you tag on each project. Linked through project_tools.">
        <button type="button" className="btn btn--primary" onClick={() => setEditing("new")}>
          <IconPlus /> Add tool
        </button>
      </PageHeader>

      <div className="tools">
        {db.tools.map((t) => (
          <article key={t.id} className="tool">
            <span className="tool__mark" style={{ "--c": t.color }}>
              {t.name.slice(0, 2)}
            </span>
            <div className="tool__info">
              <strong>{t.name}</strong>
              <span>{t.use_case || "—"}</span>
            </div>
            <span className="tool__uses">
              <b>{uses(t.id)}</b> projects
            </span>
            <div className="tool__actions">
              <button type="button" className="icon-btn icon-btn--sm" onClick={() => setEditing(t)} aria-label={`Edit ${t.name}`}>
                <IconPencil />
              </button>
              <button type="button" className="icon-btn icon-btn--sm icon-btn--danger" onClick={() => setDeleting(t)} aria-label={`Delete ${t.name}`}>
                <IconTrash />
              </button>
            </div>
          </article>
        ))}
      </div>

      {editing && <ToolForm tool={editing === "new" ? null : editing} onClose={() => setEditing(null)} />}

      <ConfirmDialog
        open={!!deleting}
        title={`Delete ${deleting?.name || "tool"}?`}
        onClose={() => setDeleting(null)}
        onConfirm={async () => {
          const tool = deleting;
          setDeleting(null);
          try {
            await deleteTool(tool.id);
            toast(`"${tool.name}" was deleted.`);
          } catch {
            return;
          }
        }}
      >
        {deleting && (
          <p>
            {uses(deleting.id) ? (
              <>
                It&apos;s tagged on <strong>{uses(deleting.id)} project(s)</strong>. Those links in project_tools are removed; the projects stay.
              </>
            ) : (
              "No project uses this tool."
            )}
          </p>
        )}
      </ConfirmDialog>
    </div>
  );
}
