import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { IconAlert, IconX } from "../icons/Icons";
import "./Modal.css";

export default function Modal({ open, title, eyebrow, onClose, children, footer, size = "md" }) {
  const box = useRef(null);
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return undefined;
    const last = document.activeElement;
    const onKey = (e) => e.key === "Escape" && close.current();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const first = box.current?.querySelector("input, select, textarea, button:not(.modal__x)");
    (first || box.current)?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      last?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal__box modal__box--${size}`} role="dialog" aria-modal="true" aria-label={title} ref={box} tabIndex={-1}>
        <header className="modal__head">
          <div>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2 className="display modal__title">{title}</h2>
          </div>
          <button type="button" className="icon-btn icon-btn--sm modal__x" onClick={onClose} aria-label="Close">
            <IconX />
          </button>
        </header>
        <div className="modal__body">{children}</div>
        {footer && <footer className="modal__foot">{footer}</footer>}
      </div>
    </div>,
    document.body
  );
}

export function ConfirmDialog({ open, title, children, confirmLabel = "Delete", onConfirm, onClose, disabled }) {
  return (
    <Modal
      open={open}
      title={title}
      eyebrow="Please confirm"
      onClose={onClose}
      size="sm"
      footer={
        <>
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn btn--danger" onClick={onConfirm} disabled={disabled}>
            {confirmLabel}
          </button>
        </>
      }
    >
      <div className="confirm">
        <span className="confirm__icon">
          <IconAlert />
        </span>
        <div className="confirm__text">{children}</div>
      </div>
    </Modal>
  );
}
