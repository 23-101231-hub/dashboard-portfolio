import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PageHeader from "../../components/pageHeader/PageHeader";
import Panel from "../../components/panel/Panel";
import { PORTFOLIO_URL } from "../../components/topbar/Topbar";
import { IconCheck, IconExternal, IconReset } from "../../components/icons/Icons";
import ContentFields from "../../sections/contentFields/ContentFields";
import { useData } from "../../context/DataContext";
import { checkPage, cleanValue, findPage, pageContent } from "../../data/sitePages";
import { timeAgo } from "../../utils/format";
import ErrorPage from "../ErrorPage/ErrorPage";
import "./SitePage.css";

const drafts = new Map();

function PageEditor({ page }) {
  const { db, savePage, toast } = useData();
  const row = db.site_pages.find((p) => p.slug === page.slug);
  const saved = useMemo(() => pageContent(page.slug, row?.content), [page.slug, row]);
  const [draft, setDraft] = useState(() => drafts.get(page.slug) || null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const data = draft || saved;
  const dirty = draft !== null;

  useEffect(() => {
    if (draft) drafts.set(page.slug, draft);
    else drafts.delete(page.slug);
  }, [page.slug, draft]);

  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const change = (key, value) => {
    setDraft((d) => ({ ...(d || saved), [key]: value }));
    setErrors({});
  };

  const save = async (e) => {
    e.preventDefault();
    const found = checkPage(page, data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`c-${first.replace(/\./g, "-")}`)?.focus();
      toast("Fix the marked fields first.", "error");
      return;
    }
    setSaving(true);
    try {
      await savePage(page.slug, page.label, cleanValue(data));
      setDraft(null);
      toast(`${page.label} was saved. Refresh the website to see it.`);
    } catch {
      setSaving(false);
      return;
    }
    setSaving(false);
  };

  return (
    <form onSubmit={save} noValidate>
      <PageHeader eyebrow="Website page" title={page.label} text={page.text}>
        <a className="btn" href={`${PORTFOLIO_URL}${page.path}`} target="_blank" rel="noreferrer">
          <IconExternal /> View page
        </a>
      </PageHeader>

      {db.pagesMissing && (
        <p className="spage__missing" role="alert">
          The website pages table isn&apos;t in Supabase yet. Run <code>supabase/site-pages.sql</code> in the SQL Editor, then reload this page. Until then, changes can&apos;t be saved.
        </p>
      )}

      {page.links && (
        <nav className="spage__links" aria-label="Related">
          {page.links.map(([to, label]) => (
            <Link key={to} to={to} className="btn">
              {label}
            </Link>
          ))}
        </nav>
      )}

      <div className="spage__groups">
        {page.groups.map((g) => (
          <Panel key={g.title} title={g.title}>
            <ContentFields fields={g.fields} data={data} errors={errors} onChange={change} />
          </Panel>
        ))}
      </div>

      <div className="spage__bar">
        <p role="status">{dirty ? "You have unsaved changes" : row ? `Last saved ${timeAgo(row.updated_at)}` : "Showing the original content"}</p>
        <button type="button" className="btn" disabled={!dirty || saving} onClick={() => { setDraft(null); setErrors({}); }}>
          <IconReset /> Undo changes
        </button>
        <button type="submit" className="btn btn--primary" disabled={!dirty || saving || db.pagesMissing}>
          <IconCheck /> {saving ? "Saving…" : "Save page"}
        </button>
      </div>
    </form>
  );
}

export default function SitePage() {
  const { slug } = useParams();
  const page = findPage(slug);
  return page ? <PageEditor key={slug} page={page} /> : <ErrorPage />;
}
