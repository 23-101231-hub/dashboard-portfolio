import { useData } from "../../context/DataContext";
import { IconAlert, IconCheck, IconX } from "../icons/Icons";
import "./Toast.css";

export default function Toasts() {
  const { toasts, dismissToast } = useData();
  return (
    <div className="toasts" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast--${t.type}`}>
          <span className="toast__icon">{t.type === "error" ? <IconAlert /> : <IconCheck />}</span>
          <p>{t.message}</p>
          <button type="button" onClick={() => dismissToast(t.id)} aria-label="Dismiss">
            <IconX />
          </button>
        </div>
      ))}
    </div>
  );
}
