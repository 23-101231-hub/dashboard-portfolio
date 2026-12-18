import { Link } from "react-router-dom";
import Panel from "../../components/panel/Panel";
import { useData } from "../../context/DataContext";
import "./CategoryDistribution.css";

export default function CategoryDistribution() {
  const { db, projectCount } = useData();
  const rows = db.categories.map((c) => ({ ...c, count: projectCount(c.id) }));
  const max = Math.max(1, ...rows.map((r) => r.count));

  return (
    <Panel title="Category distribution">
      <ul className="dist">
        {rows.map((c, i) => (
          <li key={c.id}>
            <Link to={`/projects?category=${c.id}`} className="dist__row">
              <span className="dist__name">{c.name}</span>
              <span className="dist__count">{c.count}</span>
              <span className="dist__track">
                <span
                  className={`dist__bar ${i % 2 ? "dist__bar--lime" : ""}`}
                  style={{ width: `${(c.count / max) * 100}%` }}
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
