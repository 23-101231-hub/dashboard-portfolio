import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageHeader from "../../components/pageHeader/PageHeader";
import StatusBadge from "../../components/statusBadge/StatusBadge";
import { ConfirmDialog } from "../../components/modal/Modal";
import {
  IconArchive,
  IconArrowLeft,
  IconInbox,
  IconMail,
  IconMailOpen,
  IconPlus,
  IconSearch,
  IconTrash,
} from "../../components/icons/Icons";
import { useData } from "../../context/DataContext";
import NewMessageForm from "../../sections/newMessageForm/NewMessageForm";
import { formatDateTime, initials, timeAgo } from "../../utils/format";
import "./MessagesPage.css";

const TABS = [
  { key: "", label: "All" },
  { key: "unread", label: "Unread" },
  { key: "read", label: "Read" },
  { key: "archived", label: "Archived" },
];

export default function MessagesPage() {
  const { db, setMessageStatus, deleteMessage, toast } = useData();
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState("");
  const [deleting, setDeleting] = useState(null);
  const [composing, setComposing] = useState(false);
  const detail = useRef(null);

  const tab = params.get("status") || "";
  const selectedId = params.get("id") || null;
  const messages = db.contact_messages;
  const selected = messages.find((m) => m.id === selectedId) || null;

  const counts = useMemo(() => {
    const c = { "": 0, unread: 0, read: 0, archived: 0 };
    messages.forEach((m) => {
      c[m.status] += 1;
      if (m.status !== "archived") c[""] += 1;
    });
    return c;
  }, [messages]);

  const list = messages
    .filter((m) => (tab ? m.status === tab : m.status !== "archived"))
    .filter((m) => !q.trim() || `${m.name} ${m.email} ${m.message}`.toLowerCase().includes(q.trim().toLowerCase()));

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: key === "status" });
  };

  useEffect(() => {
    if (selected && selected.status === "unread") setMessageStatus(selected.id, "read").catch(() => null);
    if (selected) detail.current?.focus({ preventScroll: true });
  }, [selectedId]);

  const change = async (status, text) => {
    try {
      await setMessageStatus(selected.id, status);
      toast(text);
    } catch {
      return;
    }
  };

  return (
    <div className="msgs-page">
      <PageHeader eyebrow="Visitor inbox" title="Messages" text="Everything sent through the Let's Talk form on your Contact page.">
        <button type="button" className="btn" onClick={() => setComposing(true)}>
          <IconPlus /> Test the contact form
        </button>
      </PageHeader>

      <div className={`msgs ${selected ? "has-selected" : ""}`}>
        <section className="msgs__list" aria-label="Message list">
          <div className="msgs__tabs" role="tablist">
            {TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={tab === t.key}
                className={`msgs__tab ${tab === t.key ? "is-on" : ""}`}
                onClick={() => setParam("status", t.key)}
              >
                {t.label}
                <span>{counts[t.key]}</span>
              </button>
            ))}
          </div>
          <label className="msgs__search">
            <IconSearch />
            <span className="sr-only">Search messages</span>
            <input className="input" type="search" placeholder="Search name, email or text..." value={q} onChange={(e) => setQ(e.target.value)} />
          </label>

          <ul className="msgs__items">
            {list.length === 0 && (
              <li className="empty">
                <strong>No messages</strong>
                {tab === "unread" ? "You're all caught up." : "Nothing here yet."}
              </li>
            )}
            {list.map((m) => (
              <li key={m.id}>
                <button
                  type="button"
                  className={`msg ${m.id === selectedId ? "is-on" : ""} ${m.status === "unread" ? "is-unread" : ""}`}
                  onClick={() => setParam("id", m.id)}
                >
                  <span className="msg__avatar">{initials(m.name)}</span>
                  <span className="msg__body">
                    <span className="msg__line">
                      <strong>{m.name}</strong>
                      <small>{timeAgo(m.created_at)}</small>
                    </span>
                    <span className="msg__text">{m.message}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="msgs__detail" aria-label="Message details" tabIndex={-1} ref={detail}>
          {!selected ? (
            <div className="msgs__none">
              <IconInbox />
              <strong>Pick a message</strong>
              <p>Choose a message from the list to read it and change its status.</p>
              <div className="msgs__flow">
                <p className="label">How a message gets here</p>
                <ol>
                  <li>A visitor fills in name, email and message on the Contact page.</li>
                  <li>The site inserts a row into contact_messages with status “unread”.</li>
                  <li>It shows up here, and the unread badge in the menu goes up.</li>
                </ol>
              </div>
            </div>
          ) : (
            <article className="mview">
              <button type="button" className="link-btn mview__back" onClick={() => setParam("id", "")}>
                <IconArrowLeft /> All messages
              </button>
              <header className="mview__head">
                <span className="mview__avatar">{initials(selected.name)}</span>
                <div>
                  <h2 className="display mview__name">{selected.name}</h2>
                  <a href={`mailto:${selected.email}`} className="mview__email">
                    {selected.email}
                  </a>
                </div>
                <StatusBadge status={selected.status} />
              </header>

              <dl className="mview__meta">
                <div>
                  <dt className="label">Received</dt>
                  <dd>{formatDateTime(selected.created_at)}</dd>
                </div>
                <div>
                  <dt className="label">Source</dt>
                  <dd>Contact page</dd>
                </div>
                <div>
                  <dt className="label">Read at</dt>
                  <dd>{selected.read_at ? formatDateTime(selected.read_at) : "—"}</dd>
                </div>
              </dl>

              <p className="mview__text">{selected.message}</p>

              <div className="mview__status">
                <span className="label">Change status</span>
                <div className="mview__seg" role="radiogroup" aria-label="Message status">
                  {[
                    ["unread", IconMail, "Unread"],
                    ["read", IconMailOpen, "Read"],
                    ["archived", IconArchive, "Archived"],
                  ].map(([s, Icon, label]) => (
                    <button
                      key={s}
                      type="button"
                      role="radio"
                      aria-checked={selected.status === s}
                      className={selected.status === s ? "is-on" : ""}
                      onClick={() => selected.status !== s && change(s, `Message marked as ${label.toLowerCase()}.`)}
                    >
                      <Icon /> {label}
                    </button>
                  ))}
                </div>
              </div>

              <footer className="mview__actions">
                <a
                  href={`mailto:${selected.email}?subject=${encodeURIComponent("Re: your message to Farida")}`}
                  className="btn btn--primary"
                >
                  <IconMail /> Reply by email
                </a>
                <button type="button" className="btn mview__del" onClick={() => setDeleting(selected)}>
                  <IconTrash /> Delete
                </button>
              </footer>
            </article>
          )}
        </section>
      </div>

      {composing && <NewMessageForm onClose={() => setComposing(false)} />}

      <ConfirmDialog
        open={!!deleting}
        title="Delete this message?"
        onClose={() => setDeleting(null)}
        onConfirm={async () => {
          const message = deleting;
          setDeleting(null);
          setParam("id", "");
          try {
            await deleteMessage(message.id);
            toast(`Message from ${message.name} was deleted.`);
          } catch {
            return;
          }
        }}
      >
        {deleting && (
          <p>
            The message from <strong>{deleting.name}</strong> will be removed for good. If you only want it out of the inbox, archive it
            instead.
          </p>
        )}
      </ConfirmDialog>
    </div>
  );
}
