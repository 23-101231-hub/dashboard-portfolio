import "./PageHeader.css";

export default function PageHeader({ eyebrow, title, text, children }) {
  return (
    <header className="page-header">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display page-header__title">{title}</h1>
        {text && <p className="page-header__text">{text}</p>}
      </div>
      {children && <div className="page-header__actions">{children}</div>}
    </header>
  );
}
