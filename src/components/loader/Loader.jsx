import logo from "../../assets/fofa-logo.png";
import "./Loader.css";

export default function Loader({ text = "Loading", children }) {
  return (
    <div className="loader" role="status">
      <img src={logo} alt="FoFa" className="loader__logo" />
      <span className="loader__bar" />
      <p className="label">{text}</p>
      {children}
    </div>
  );
}
