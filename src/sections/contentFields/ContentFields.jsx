import ImagePicker from "../../components/imagePicker/ImagePicker";
import { IconArrowLeft, IconArrowRight, IconPlus, IconTrash, IconUpload, IconX } from "../../components/icons/Icons";
import { useData } from "../../context/DataContext";
import { siteSlug } from "../../utils/format";
import { imageUrl } from "../../utils/supabase";
import "./ContentFields.css";

const move = (list, from, to) => {
  const next = [...list];
  next.splice(to, 0, next.splice(from, 1)[0]);
  return next;
};

function RowButtons({ index, count, label, onMove, onRemove }) {
  return (
    <div className="cfields__tools">
      <button type="button" className="icon-btn icon-btn--sm cfields__up" disabled={index === 0} onClick={() => onMove(index, index - 1)} aria-label={`Move ${label} up`}>
        <IconArrowLeft />
      </button>
      <button type="button" className="icon-btn icon-btn--sm cfields__down" disabled={index === count - 1} onClick={() => onMove(index, index + 1)} aria-label={`Move ${label} down`}>
        <IconArrowRight />
      </button>
      {onRemove && (
        <button type="button" className="icon-btn icon-btn--sm icon-btn--danger" onClick={() => onRemove(index)} aria-label={`Remove ${label}`}>
          <IconTrash />
        </button>
      )}
    </div>
  );
}

function ItemsField({ field, value, path, errors, onChange }) {
  const { noun, fields, fixed, min = 0, max = Infinity } = field;
  const blank = () =>
    Object.fromEntries(fields.map((f) => [f.key, f.type === "lines" ? [] : f.type === "select" ? f.options[0][0] : ""]));

  return (
    <div className="cfields__items">
      {value.map((row, i) => (
        <div key={i} className="cfields__item" role="group" aria-label={`${noun} ${i + 1}`}>
          <header className="cfields__item-head">
            <strong>
              {noun} {i + 1}
            </strong>
            {!fixed && (
              <RowButtons
                index={i}
                count={value.length}
                label={`${noun} ${i + 1}`}
                onMove={(a, b) => onChange(move(value, a, b))}
                onRemove={value.length > min ? (n) => onChange(value.filter((_, k) => k !== n)) : null}
              />
            )}
          </header>
          <ContentFields
            fields={fields}
            data={row}
            path={`${path}.${i}`}
            errors={errors}
            onChange={(key, v) => onChange(value.map((r, k) => (k === i ? { ...r, [key]: v } : r)))}
          />
        </div>
      ))}
      {!fixed && value.length < max && (
        <button type="button" className="btn" onClick={() => onChange([...value, blank()])}>
          <IconPlus /> Add {noun.toLowerCase()}
        </button>
      )}
    </div>
  );
}

function ProjectsField({ id, value, onChange }) {
  const { db } = useData();
  const published = db.projects.filter((p) => p.status === "published");
  const bySlug = Object.fromEntries(db.projects.map((p) => [siteSlug(p), p]));
  const left = published.filter((p) => !value.includes(siteSlug(p)));

  return (
    <div className="cfields__projects">
      {value.length > 0 && (
        <ol>
          {value.map((slug, i) => {
            const p = bySlug[slug];
            const label = p ? p.title : slug;
            return (
              <li key={slug}>
                {p?.thumbnail_url ? <img src={p.thumbnail_url} alt="" /> : <span className="cfields__noimg" />}
                <span>
                  {label}
                  {p?.status !== "published" && <small>Not published, so it stays hidden</small>}
                </span>
                <RowButtons
                  index={i}
                  count={value.length}
                  label={label}
                  onMove={(a, b) => onChange(move(value, a, b))}
                  onRemove={(n) => onChange(value.filter((_, k) => k !== n))}
                />
              </li>
            );
          })}
        </ol>
      )}
      <select id={id} className="select" value="" onChange={(e) => e.target.value && onChange([...value, e.target.value])}>
        <option value="">{left.length ? "Add a project…" : "Every published project is here"}</option>
        {left.map((p) => (
          <option key={p.id} value={siteSlug(p)}>
            {p.title}
          </option>
        ))}
      </select>
    </div>
  );
}

function FileField({ id, value, onChange }) {
  const picked = value instanceof File;
  return (
    <div className="cfields__file">
      <span>{picked ? value.name : value ? <a href={imageUrl(value)} target="_blank" rel="noreferrer">Open the uploaded file</a> : "Using the original CV from the website"}</span>
      <label className="btn">
        <IconUpload /> Choose PDF
        <input
          id={id}
          type="file"
          accept="application/pdf"
          onChange={(e) => {
            if (e.target.files[0]) onChange(e.target.files[0]);
            e.target.value = "";
          }}
        />
      </label>
      {value && (
        <button type="button" className="icon-btn" onClick={() => onChange("")} aria-label="Go back to the original file">
          <IconX />
        </button>
      )}
    </div>
  );
}

function Control({ field, id, value, error, path, errors, onChange }) {
  const { db } = useData();
  const props = { id, "aria-invalid": Boolean(error) || undefined, "aria-describedby": error ? `${id}-error` : undefined };

  switch (field.type) {
    case "area":
      return <textarea {...props} className={`textarea ${error ? "is-invalid" : ""}`} rows={field.rows || 3} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />;
    case "lines":
      return (
        <textarea
          {...props}
          className={`textarea ${error ? "is-invalid" : ""}`}
          rows={Math.max(3, (value || []).length + 1)}
          value={(value || []).join("\n")}
          onChange={(e) => onChange(e.target.value ? e.target.value.split("\n") : [])}
        />
      );
    case "select":
    case "category": {
      const options = field.type === "category" ? [...db.categories.map((c) => [c.name, c.name]), ["All", "All projects"]] : field.options;
      const known = options.some(([v]) => v === value);
      return (
        <select {...props} className={`select ${error ? "is-invalid" : ""}`} value={value ?? ""} onChange={(e) => onChange(e.target.value)}>
          {!known && <option value={value ?? ""}>{value || "Choose…"}</option>}
          {options.map(([v, label]) => (
            <option key={v} value={v}>
              {label}
            </option>
          ))}
        </select>
      );
    }
    case "image":
      return (
        <>
          {!value && !field.optional && <p className="field__hint">Using the original image from the website.</p>}
          <ImagePicker compact keepPng value={imageUrl(value)} onPick={onChange} onClear={() => onChange("")} label="Upload a new image" />
        </>
      );
    case "file":
      return <FileField id={id} value={value} onChange={onChange} />;
    case "projects":
      return <ProjectsField id={id} value={value || []} onChange={onChange} />;
    case "items":
      return <ItemsField field={field} value={value || []} path={path} errors={errors} onChange={onChange} />;
    default:
      return (
        <input
          {...props}
          className={`input ${error ? "is-invalid" : ""}`}
          type={field.type}
          maxLength={field.max}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
        />
      );
  }
}

export default function ContentFields({ fields, data, path = "", errors, onChange }) {
  return (
    <div className="cfields">
      {fields.map((f) => {
        const full = path ? `${path}.${f.key}` : f.key;
        const id = `c-${full.replace(/\./g, "-")}`;
        const error = errors[full];
        const hint = f.hint || (f.type === "lines" ? "One per line." : "");
        const named = !["items", "image"].includes(f.type);
        return (
          <div key={f.key} className={`field ${f.wide ? "cfields__wide" : ""}`}>
            {named ? (
              <label className="field__label" htmlFor={id}>
                {f.label} {f.required && <b>*</b>}
              </label>
            ) : (
              <span className="field__label">{f.label}</span>
            )}
            {hint && <p className="field__hint cfields__hint">{hint}</p>}
            <Control field={f} id={id} value={data[f.key]} error={error} path={full} errors={errors} onChange={(v) => onChange(f.key, v)} />
            {error && (
              <p id={`${id}-error`} className="field__error">
                {error}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
