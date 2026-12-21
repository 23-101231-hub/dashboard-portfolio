import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ConfirmDialog } from "../../components/modal/Modal";
import PageHeader from "../../components/pageHeader/PageHeader";
import { IconFile, IconLink, IconTrash, IconUpload } from "../../components/icons/Icons";
import { useData } from "../../context/DataContext";
import { findPage } from "../../data/sitePages";
import { readImage, siteSlug } from "../../utils/format";
import { deleteUpload, friendlyError, imageUrl, listUploads, uploadFile, uploadImage } from "../../utils/supabase";
import "./MediaPage.css";

const FILTERS = [
  ["all", "All"],
  ["used", "Used"],
  ["unused", "Not used"],
];

const fileSize = (bytes) => (bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`);

function placesOf(db) {
  const places = [];
  db.projects.forEach((p) => {
    const images = db.project_images.filter((i) => i.project_id === p.id).map((i) => i.image_path);
    places.push({ label: p.title, to: `/projects/${p.id}/edit`, paths: [p.thumbnail_path, ...images].filter(Boolean) });
  });
  db.site_pages.forEach((row) => {
    const project = row.slug.startsWith("case-") && db.projects.find((p) => `case-${siteSlug(p)}` === row.slug);
    places.push({
      label: project ? `${project.title} case study` : findPage(row.slug)?.label || row.slug,
      to: project ? `/case-studies/${siteSlug(project)}` : `/pages/${row.slug}`,
      paths: [JSON.stringify(row.content)],
    });
  });
  return places;
}

export default function MediaPage() {
  const { db, refresh, toast } = useData();
  const input = useRef(null);
  const [files, setFiles] = useState(null);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [busy, setBusy] = useState(false);
  const [deleting, setDeleting] = useState(null);

  const load = useCallback(
    () =>
      listUploads()
        .then((list) => {
          setFiles(list);
          setError("");
        })
        .catch((e) => setError(friendlyError(e))),
    []
  );

  useEffect(() => {
    load();
  }, [load]);

  const media = useMemo(() => {
    const places = placesOf(db);
    const usedIn = (path) => places.filter((p) => p.paths.some((x) => x.includes(path)));
    const uploads = [...(files || [])]
      .sort((a, b) => (b.created_at || "").localeCompare(a.created_at || ""))
      .map((f) => ({ ...f, uploaded: true, places: usedIn(f.path) }));
    const listed = new Set(uploads.map((f) => f.path));
    const project = [...new Set(db.projects.map((p) => p.thumbnail_path).concat(db.project_images.map((i) => i.image_path)))]
      .filter((path) => path && !listed.has(path))
      .map((path) => ({ path, name: path.split("/").pop(), type: "image/", places: usedIn(path) }));
    return [...uploads, ...project];
  }, [db, files]);

  const count = { all: media.length, used: media.filter((m) => m.places.length).length };
  count.unused = count.all - count.used;
  const shown = media.filter((m) => filter === "all" || (filter === "used") === m.places.length > 0);

  const upload = async (picked) => {
    if (!picked.length) return;
    setBusy(true);
    let done = 0;
    for (const file of picked) {
      try {
        if (file.type === "application/pdf") await uploadFile(file, "library", "pdf");
        else await uploadImage(await readImage(file, { max: 1800, keepPng: true }), "library");
        done += 1;
      } catch (e) {
        toast(`${file.name}: ${friendlyError(e)}`, "error");
      }
    }
    if (done) toast(done === 1 ? "The file was uploaded." : `${done} files were uploaded.`);
    await load();
    setBusy(false);
  };

  const copy = async (path) => {
    try {
      await navigator.clipboard.writeText(imageUrl(path));
      toast("Link copied. Paste it in any image field.");
    } catch {
      toast("Couldn't copy the link.", "error");
    }
  };

  const remove = async () => {
    const file = deleting;
    setDeleting(null);
    try {
      const fresh = await refresh();
      if (placesOf(fresh).some((p) => p.paths.some((x) => x.includes(file.path)))) {
        toast("This file is used on the website, so it wasn't deleted.", "error");
        return;
      }
      await deleteUpload(file.path);
      toast(`"${file.name}" was deleted.`);
      await load();
    } catch (e) {
      toast(friendlyError(e), "error");
    }
  };

  return (
    <div>
      <PageHeader eyebrow="Images & files" title="Media library" text="Every project image and everything you uploaded. Copy the link of an uploaded image and paste it in any image field.">
        <button type="button" className="btn btn--primary" disabled={busy} onClick={() => input.current.click()}>
          <IconUpload /> {busy ? "Uploading…" : "Upload files"}
        </button>
        <input
          ref={input}
          type="file"
          accept="image/*,application/pdf"
          multiple
          hidden
          aria-label="Choose files to upload"
          onChange={(e) => {
            upload([...e.target.files]);
            e.target.value = "";
          }}
        />
      </PageHeader>

      {error && (
        <p className="media__error" role="alert">
          Couldn&apos;t load your uploads: {error}
        </p>
      )}

      <div className="media__filters" role="group" aria-label="Filter files">
        {FILTERS.map(([key, label]) => (
          <button key={key} type="button" className="media__filter" aria-pressed={filter === key} onClick={() => setFilter(key)}>
            {label} <span>{count[key]}</span>
          </button>
        ))}
      </div>

      {!files && !error && <p className="muted">Loading your uploads…</p>}

      {shown.length > 0 ? (
        <ul className="media">
          {shown.map((m) => (
            <li key={m.path} className="media__item">
              <a className="media__view" href={imageUrl(m.path)} target="_blank" rel="noreferrer" aria-label={`Open ${m.name}`}>
                {m.type.startsWith("image/") ? <img src={imageUrl(m.path)} alt="" loading="lazy" /> : <IconFile />}
              </a>
              <div className="media__info">
                <strong title={m.name}>{m.name}</strong>
                {m.places.length ? (
                  <span>
                    <Link to={m.places[0].to}>{m.places[0].label}</Link>
                    {m.places.length > 1 && ` +${m.places.length - 1}`}
                  </span>
                ) : (
                  <span>Not used · {fileSize(m.size)}</span>
                )}
              </div>
              <div className="media__actions">
                {m.uploaded && (
                  <button type="button" className="icon-btn icon-btn--sm" onClick={() => copy(m.path)} aria-label={`Copy link to ${m.name}`}>
                    <IconLink />
                  </button>
                )}
                {m.uploaded && !m.places.length && (
                  <button type="button" className="icon-btn icon-btn--sm icon-btn--danger" onClick={() => setDeleting(m)} aria-label={`Delete ${m.name}`}>
                    <IconTrash />
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        files && (
          <div className="empty">
            <strong>Nothing here</strong>
            {filter === "unused" ? "Every file is used on the website." : "Upload your first image."}
          </div>
        )
      )}

      <ConfirmDialog open={!!deleting} title="Delete this file?" onClose={() => setDeleting(null)} onConfirm={remove}>
        {deleting && (
          <p>
            <strong>{deleting.name}</strong> isn&apos;t used on the website. Deleting it can&apos;t be undone.
          </p>
        )}
      </ConfirmDialog>
    </div>
  );
}
