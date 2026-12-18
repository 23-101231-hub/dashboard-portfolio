import { Link } from "react-router-dom";
import { pad } from "../../utils/format";
import "./StatCard.css";

export default function StatCard({ label, value, hint, icon: Icon, tone = "pink", to }) {
  const Tag = to ? Link : "div";
  return (
    <Tag to={to} className={`stat stat--${tone}`}>
      <div className="stat__top">
        <span className="label stat__label">{label}</span>
        <span className="stat__icon">
          <Icon />
        </span>
      </div>
      <strong className="stat__value">{pad(value)}</strong>
      <span className="stat__hint">{hint}</span>
    </Tag>
  );
}
