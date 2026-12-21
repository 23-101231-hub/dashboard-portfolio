import { useRef, useState } from "react";
import { readImage } from "../../utils/format";
import { IconImage, IconLink, IconUpload, IconX } from "../icons/Icons";
import "./ImagePicker.css";

export default function ImagePicker({ value, onPick, onClear, invalid, compact = false, keepPng = false, label = "Upload image" }) {
  const input = useRef(null);
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [drag, setDrag] = useState(false);

  const take = async (file) => {
    if (!file) return;
    setError("");
    try {
      onPick(await readImage(file, keepPng ? { max: 1400, keepPng } : {}));
    } catch (e) {
      setError(e.message);
    }
  };

  const addUrl = () => {
    const v = url.trim();
    if (!/^https?:\/\/\S+$/.test(v) && !v.startsWith("/")) {
      setError("Paste a full image link that starts with https://");
      return;
    }
    setError("");
    onPick(v);
    setUrl("");
  };

  return (
    <div className={`picker ${compact ? "picker--compact" : ""}`}>
      {value ? (
        <div className="picker__preview">
          <img src={value} alt="Selected" />
          <div className="picker__over">
            <button type="button" className="btn" onClick={() => input.current.click()}>
              <IconUpload /> Replace
            </button>
            {onClear && (
              <button type="button" className="icon-btn icon-btn--danger" onClick={onClear} aria-label="Remove image">
                <IconX />
              </button>
            )}
          </div>
        </div>
      ) : (
        <button
          type="button"
          className={`picker__drop ${drag ? "is-drag" : ""} ${invalid ? "is-invalid" : ""}`}
          onClick={() => input.current.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            take(e.dataTransfer.files[0]);
          }}
        >
          <IconImage />
          <strong>{label}</strong>
          <span>Drag a file here or click · JPG, PNG, WebP</span>
        </button>
      )}

      <input
        ref={input}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          take(e.target.files[0]);
          e.target.value = "";
        }}
      />

      <div className="picker__url">
        <IconLink />
        <input
          className="input"
          type="url"
          placeholder="…or paste an image URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addUrl();
            }
          }}
          aria-label="Image URL"
        />
        <button type="button" className="btn" onClick={addUrl} disabled={!url.trim()}>
          Add
        </button>
      </div>
      {error && <p className="field__error">{error}</p>}
    </div>
  );
}
