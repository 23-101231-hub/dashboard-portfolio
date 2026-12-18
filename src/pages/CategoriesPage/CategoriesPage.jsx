import { useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../../components/pageHeader/PageHeader";
import { ConfirmDialog } from "../../components/modal/Modal";
import { IconArrowRight, IconPencil, IconPlus, IconTrash } from "../../components/icons/Icons";
import { useData } from "../../context/DataContext";
import CategoryForm from "../../sections/categoryForm/CategoryForm";
import { formatDate, pad } from "../../utils/format";
import "./CategoriesPage.css";

export default function CategoriesPage() {
  const { db, projectCount, deleteCategory, toast } = useData();
  const [editing, setEditing] = useState(null); // null | "new" | category
  const [deleting, setDeleting] = useState(null);
  const [moveTo, setMoveTo] = useState("");

  const total = db.projects.length || 1;
  const count = deleting ? projectCount(deleting.id) : 0;
  const others = deleting ? db.categories.filter((c) => c.id !== deleting.id) : [];

  const askDelete = (c) => {
    setMoveTo("");
    setDeleting(c);
  };

  const confirm = () => {
    const target = db.categories.find((c) => c.id === Number(moveTo));
    deleteCategory(deleting.id, target ? target.id : null);
    toast(
      count
        ? `"${deleting.name}" was deleted. ${count} project${count > 1 ? "s" : ""} moved to "${target.name}".`
        : `"${deleting.name}" was deleted.`
    );
    setDeleting(null);
  };

  return (
    <div>
      <PageHeader eyebrow="Organize your work" title="Categories" text="The filters visitors use on the Work page of your portfolio.">
        <button type="button" className="btn btn--primary" onClick={() => setEditing("new")}>
          <IconPlus /> Add category
        </button>
      </PageHeader>

      <div className="cats">
        {db.categories.map((c, i) => {
          const n = projectCount(c.id);
          return (
            <article key={c.id} className="cat">
              <div className="cat__top">
                <span className={`cat__num ${i % 2 ? "cat__num--lime" : ""}`}>{pad(i + 1)}</span>
                <div className="cat__actions">
                  <button type="button" className="icon-btn icon-btn--sm" onClick={() => setEditing(c)} aria-label={`Edit ${c.name}`}>
                    <IconPencil />
                  </button>
                  <button type="button" className="icon-btn icon-btn--sm icon-btn--danger" onClick={() => askDelete(c)} aria-label={`Delete ${c.name}`}>
                    <IconTrash />
                  </button>
                </div>
              </div>
              <h2 className="display cat__name">{c.name}</h2>
              <p className="cat__slug">/{c.slug}</p>
              <p className="cat__desc">{c.description || <em>No description yet.</em>}</p>
              <div className="cat__meter">
                <span className="cat__count">
                  <strong>{pad(n)}</strong> project{n === 1 ? "" : "s"}
                </span>
                <span className="cat__track">
                  <span className={i % 2 ? "is-lime" : ""} style={{ width: `${(n / total) * 100}%` }} />
                </span>
              </div>
              <footer className="cat__foot">
                <span>Updated {formatDate(c.updated_at)}</span>
                <Link to={`/projects?category=${c.id}`} className="link-btn">
                  View projects <IconArrowRight />
                </Link>
              </footer>
            </article>
          );
        })}

        <button type="button" className="cat cat--add" onClick={() => setEditing("new")}>
          <IconPlus />
          <span>Add category</span>
        </button>
      </div>

      {editing && <CategoryForm category={editing === "new" ? null : editing} onClose={() => setEditing(null)} />}

      <ConfirmDialog
        open={!!deleting}
        title={`Delete ${deleting?.name || "category"}?`}
        confirmLabel={count ? "Move & delete" : "Yes, delete"}
        onClose={() => setDeleting(null)}
        onConfirm={confirm}
        disabled={count > 0 && !moveTo}
      >
        {deleting &&
          (count ? (
            <>
              <p>
                <strong>{count} project{count > 1 ? "s" : ""}</strong> still belong to this category. Every project needs a category,
                so choose where to move them before deleting.
              </p>
              <label className="field">
                <span className="field__label">Move projects to</span>
                <select className="select" value={moveTo} onChange={(e) => setMoveTo(e.target.value)}>
                  <option value="">Choose a category</option>
                  {others.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              {others.length === 0 && <p className="field__error">Add another category first.</p>}
            </>
          ) : (
            <p>This category has no projects, so nothing else changes. This can&apos;t be undone.</p>
          ))}
      </ConfirmDialog>
    </div>
  );
}
