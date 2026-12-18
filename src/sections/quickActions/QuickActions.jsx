import { Link } from "react-router-dom";
import Panel from "../../components/panel/Panel";
import { IconMessage, IconPlus, IconTag } from "../../components/icons/Icons";
import "./QuickActions.css";

export default function QuickActions() {
  return (
    <Panel title="Quick actions">
      <div className="quick">
        <Link to="/projects/new" className="btn btn--primary btn--block">
          <IconPlus /> Add new project
        </Link>
        <Link to="/categories" className="btn btn--block">
          <IconTag /> Manage categories
        </Link>
        <Link to="/messages" className="btn btn--block">
          <IconMessage /> View messages
        </Link>
      </div>
    </Panel>
  );
}
