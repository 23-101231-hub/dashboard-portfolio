import "./Panel.css";

export default function Panel({ title, action, children, className = "", flush = false }) {
  return (
    <section className={`panel ${flush ? "panel--flush" : ""} ${className}`}>
      {title && (
        <header className="panel__head">
          <h2 className="display panel__title">{title}</h2>
          {action}
        </header>
      )}
      <div className="panel__body">{children}</div>
    </section>
  );
}
