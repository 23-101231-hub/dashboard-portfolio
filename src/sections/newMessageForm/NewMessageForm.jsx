import { useState } from "react";
import Modal from "../../components/modal/Modal";
import { IconMail } from "../../components/icons/Icons";
import { useData } from "../../context/DataContext";

export default function NewMessageForm({ onClose }) {
  const { createMessage, toast } = useData();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const found = {};
    if (!form.name.trim()) found.name = "Your name is required.";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) found.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) found.message = "The message should be at least 10 characters.";
    setErrors(found);
    if (Object.keys(found).length) return;
    setSaving(true);
    try {
      await createMessage({ name: form.name.trim(), email: form.email.trim(), message: form.message.trim() });
    } catch {
      setSaving(false);
      return;
    }
    toast(`New message from ${form.name.trim()} arrived in the inbox.`);
    onClose();
  };

  const field = (key, label, el) => (
    <div className="field">
      <label className="field__label" htmlFor={`m-${key}`}>
        {label} <b>*</b>
      </label>
      {el}
      {errors[key] && <p className="field__error">{errors[key]}</p>}
    </div>
  );

  return (
    <Modal
      open
      eyebrow="Contact page · visitor view"
      title="Let's talk"
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="msg-form" className="btn btn--primary" disabled={saving}>
            <IconMail /> {saving ? "Sending…" : "Send message"}
          </button>
        </>
      }
    >
      <form id="msg-form" className="cform" onSubmit={submit} noValidate>
        <p className="field__hint">This is the form visitors fill in on the Contact page. Sending it creates a new record in contact_messages.</p>
        {field(
          "name",
          "Name",
          <input id="m-name" className={`input ${errors.name ? "is-invalid" : ""}`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
        )}
        {field(
          "email",
          "Email",
          <input id="m-email" type="email" className={`input ${errors.email ? "is-invalid" : ""}`} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" />
        )}
        {field(
          "message",
          "Message",
          <textarea id="m-message" rows={4} className={`textarea ${errors.message ? "is-invalid" : ""}`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me about your project" />
        )}
      </form>
    </Modal>
  );
}
