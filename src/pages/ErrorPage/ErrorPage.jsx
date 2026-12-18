import { Link } from "react-router-dom";
import { IconArrowLeft } from "../../components/icons/Icons";
import "./ErrorPage.css";

export default function ErrorPage({ message = "This page doesn't exist in the dashboard." }) {
  return (
    <div className="error-page">
      <p className="eyebrow">Error 404</p>
      <h1 className="display error-page__title">Lost in the studio</h1>
      <p className="error-page__text">{message}</p>
      <Link to="/" className="btn btn--primary">
        <IconArrowLeft /> Back to overview
      </Link>
    </div>
  );
}
