import { useState } from "react";
import PageHeader from "../../components/pageHeader/PageHeader";
import Panel from "../../components/panel/Panel";
import { ConfirmDialog } from "../../components/modal/Modal";
import { IconCheck, IconReset } from "../../components/icons/Icons";
import { useData } from "../../context/DataContext";
import { initials } from "../../utils/format";
import "./SettingsPage.css";

const TABLES = [
  ["admins", "Admin account"],
  ["categories", "Categories"],
  ["projects", "Projects"],
  ["project_images", "Project images"],
  ["tools", "Tools"],
  ["project_tools", "Project ↔ tool links"],
  ["contact_messages", "Contact messages"],
  ["activity_log", "Activity log"],
];

export default function SettingsPage() {
  const { db, admin, updateAdmin, resetData, toast } = useData();
  const [form, setForm] = useState({ full_name: admin.full_name, email: admin.email });
  const [errors, setErrors] = useState({});
  const [resetting, setResetting] = useState(false);

  const save = (e) => {
    e.preventDefault();
    const found = {};
    if (!form.full_name.trim()) found.full_name = "Your name is required.";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) found.email = "Enter a valid email address.";
    setErrors(found);
    if (Object.keys(found).length) return;
    updateAdmin({ full_name: form.full_name.trim(), email: form.email.trim() });
    toast("Profile saved.");
  };

  return (
    <div>
      <PageHeader eyebrow="Account & data" title="Settings" text="Your admin profile and the demo data behind the dashboard." />

      <div className="settings">
        <Panel title="Admin profile">
          <form className="settings__form" onSubmit={save} noValidate>
            <div className="settings__who">
              <span className="settings__avatar">{initials(form.full_name || "?")}</span>
              <div>
                <strong>{admin.full_name}</strong>
                <span>{admin.role}</span>
              </div>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="s-name">
                Full name
              </label>
              <input id="s-name" className={`input ${errors.full_name ? "is-invalid" : ""}`} value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
              {errors.full_name && <p className="field__error">{errors.full_name}</p>}
            </div>
            <div className="field">
              <label className="field__label" htmlFor="s-email">
                Email
              </label>
              <input id="s-email" type="email" className={`input ${errors.email ? "is-invalid" : ""}`} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              {errors.email && <p className="field__error">{errors.email}</p>}
            </div>
            <div>
              <button type="submit" className="btn btn--primary">
                <IconCheck /> Save profile
              </button>
            </div>
          </form>
        </Panel>

        <Panel title="Database tables">
          <p className="settings__note">Rows in each table right now. Stored in this browser until Supabase is connected.</p>
          <ul className="settings__tables">
            {TABLES.map(([key, label]) => (
              <li key={key}>
                <span>
                  <code>{key}</code>
                  <small>{label}</small>
                </span>
                <strong>{db[key].length}</strong>
              </li>
            ))}
          </ul>
          <button type="button" className="btn settings__reset" onClick={() => setResetting(true)}>
            <IconReset /> Reset demo data
          </button>
        </Panel>
      </div>

      <ConfirmDialog
        open={resetting}
        title="Reset all data?"
        confirmLabel="Reset data"
        onClose={() => setResetting(false)}
        onConfirm={() => {
          resetData();
          setResetting(false);
          toast("Demo data was reset to the portfolio content.");
        }}
      >
        <p>Every change you made here (projects, categories, tools and messages) is replaced with the original portfolio content.</p>
      </ConfirmDialog>
    </div>
  );
}
