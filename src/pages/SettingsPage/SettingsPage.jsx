import { useState } from "react";
import PageHeader from "../../components/pageHeader/PageHeader";
import Panel from "../../components/panel/Panel";
import { IconArrowRight, IconCheck } from "../../components/icons/Icons";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { friendlyError } from "../../utils/supabase";
import { initials } from "../../utils/format";
import "./SettingsPage.css";

const TABLES = [
  ["categories", "Categories"],
  ["projects", "Projects"],
  ["project_images", "Project images"],
  ["tools", "Tools"],
  ["project_tools", "Project ↔ tool links"],
  ["contact_messages", "Contact messages"],
  ["site_pages", "Website pages"],
  ["activity_log", "Activity log (latest 40)"],
];

export default function SettingsPage() {
  const { db, toast } = useData();
  const { admin, renameAdmin, signOut } = useAuth();
  const [name, setName] = useState(admin.full_name);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const save = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Your name is required.");
      return;
    }
    setError("");
    setSaving(true);
    try {
      await renameAdmin(name.trim());
      toast("Profile saved.");
    } catch (err) {
      toast(friendlyError(err), "error");
    }
    setSaving(false);
  };

  return (
    <div>
      <PageHeader eyebrow="Account & data" title="Settings" text="Your admin profile and the Supabase tables behind the dashboard." />

      <div className="settings">
        <Panel title="Admin profile">
          <form className="settings__form" onSubmit={save} noValidate>
            <div className="settings__who">
              <span className="settings__avatar">{initials(name || "?")}</span>
              <div>
                <strong>{admin.full_name}</strong>
                <span>{admin.role}</span>
              </div>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="s-name">
                Full name
              </label>
              <input id="s-name" className={`input ${error ? "is-invalid" : ""}`} value={name} onChange={(e) => setName(e.target.value)} />
              {error && <p className="field__error">{error}</p>}
            </div>
            <div className="field">
              <label className="field__label" htmlFor="s-email">
                Sign-in email
              </label>
              <input id="s-email" type="email" className="input" value={admin.email} readOnly />
              <p className="field__hint">Your email and password are managed in Supabase → Authentication.</p>
            </div>
            <div className="settings__actions">
              <button type="submit" className="btn btn--primary" disabled={saving}>
                <IconCheck /> {saving ? "Saving…" : "Save profile"}
              </button>
              <button type="button" className="btn settings__out" onClick={signOut}>
                Sign out <IconArrowRight />
              </button>
            </div>
          </form>
        </Panel>

        <Panel title="Database tables">
          <p className="settings__note">Rows in each Supabase table right now.</p>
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
        </Panel>
      </div>
    </div>
  );
}
