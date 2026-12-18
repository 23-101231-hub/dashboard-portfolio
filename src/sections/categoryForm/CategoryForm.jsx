import { useState } from "react";
import Modal from "../../components/modal/Modal";
import { IconCheck } from "../../components/icons/Icons";
import { useData } from "../../context/DataContext";
import { slugify } from "../../utils/format";

export default function CategoryForm({ category, onClose }) {
  const { db, createCategory, updateCategory, toast } = useData();
  const [form, setForm] = useState({
    name: category?.name || "",
    slug: category?.slug || "",
    description: category?.description || "",
  });
  const [slugTouched, setSlugTouched] = useState(!!category);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const check = (f) => {
    const e = {};
    const name = f.name.trim();
    if (!name) e.name = "Give the category a name.";
    else if (db.categories.some((c) => c.name.toLowerCase() === name.toLowerCase() && c.id !== category?.id))
      e.name = "A category with this name already exists.";
    if (!f.slug) e.slug = "The slug is needed for the category's URL.";
    else if (db.categories.some((c) => c.slug === f.slug && c.id !== category?.id)) e.slug = "This slug is taken.";
    if (f.description.length > 160) e.description = "Keep it under 160 characters.";
    return e;
  };

  const change = (key, value) => {
    setForm((f) => {
      const next = { ...f, [key]: value };
      if (key === "name" && !slugTouched) next.slug = slugify(value);
      if (Object.keys(errors).length) setErrors(check(next));
      return next;
    });
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = check(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    const data = { name: form.name.trim(), slug: form.slug, description: form.description.trim() };
    setSaving(true);
    try {
      if (category) await updateCategory(category.id, data);
      else await createCategory(data);
    } catch {
      setSaving(false);
      return;
    }
    toast(`Category "${data.name}" was ${category ? "updated" : "added"}.`);
    onClose();
  };

  return (
    <Modal
      open
      eyebrow={category ? "Update category" : "Create category"}
      title={category ? `Edit ${category.name}` : "Add new category"}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="category-form" className="btn btn--primary" disabled={saving}>
            <IconCheck /> {saving ? "Saving…" : category ? "Save changes" : "Add category"}
          </button>
        </>
      }
    >
      <form id="category-form" className="cform" onSubmit={submit} noValidate>
        <div className="field">
          <label className="field__label" htmlFor="c-name">
            Name <b>*</b>
          </label>
          <input
            id="c-name"
            className={`input ${errors.name ? "is-invalid" : ""}`}
            value={form.name}
            onChange={(e) => change("name", e.target.value)}
            placeholder="e.g. Motion Design"
          />
          {errors.name && <p className="field__error">{errors.name}</p>}
        </div>
        <div className="field">
          <label className="field__label" htmlFor="c-slug">
            Slug <b>*</b>
          </label>
          <input
            id="c-slug"
            className={`input ${errors.slug ? "is-invalid" : ""}`}
            value={form.slug}
            onChange={(e) => {
              setSlugTouched(true);
              change("slug", slugify(e.target.value));
            }}
            placeholder="motion-design"
          />
          {errors.slug ? <p className="field__error">{errors.slug}</p> : <p className="field__hint">faridarashad.com/work?type={form.slug || "…"}</p>}
        </div>
        <div className="field">
          <label className="field__label" htmlFor="c-desc">
            Description
          </label>
          <textarea
            id="c-desc"
            className={`textarea ${errors.description ? "is-invalid" : ""}`}
            rows={3}
            value={form.description}
            onChange={(e) => change("description", e.target.value)}
            placeholder="What kind of work goes in this category?"
          />
          <p className={errors.description ? "field__error" : "field__hint"}>
            {errors.description || `${form.description.length}/160`}
          </p>
        </div>
      </form>
    </Modal>
  );
}
