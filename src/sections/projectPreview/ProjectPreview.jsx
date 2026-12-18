import { Link } from "react-router-dom";
import Modal from "../../components/modal/Modal";
import StatusBadge from "../../components/statusBadge/StatusBadge";
import { IconExternal, IconPencil } from "../../components/icons/Icons";
import { useData } from "../../context/DataContext";
import { formatDate } from "../../utils/format";
import "./ProjectPreview.css";

export default function ProjectPreview({ project, onClose }) {
  const { categoryById, toolsFor, imagesFor } = useData();
  if (!project) return null;
  const images = imagesFor(project.id);

  return (
    <Modal
      open
      size="lg"
      eyebrow={categoryById[project.category_id]?.name}
      title={project.title}
      onClose={onClose}
      footer={
        <>
          {project.status === "published" && project.live_url && (
            <a href={project.live_url} target="_blank" rel="noreferrer" className="btn">
              Open on website <IconExternal />
            </a>
          )}
          <Link to={`/projects/${project.id}/edit`} className="btn btn--primary">
            <IconPencil /> Edit project
          </Link>
        </>
      }
    >
      <div className="preview">
        <img src={project.thumbnail_url} alt={project.title} className="preview__cover" />
        <div className="preview__meta">
          <StatusBadge status={project.status} />
          {project.featured && <span className="chip preview__feat">Featured</span>}
          <span className="muted">{project.platform}</span>
          <span className="muted">Updated {formatDate(project.updated_at)}</span>
        </div>
        {project.tagline && <p className="preview__tagline">{project.tagline}</p>}
        <p className="preview__desc">{project.description}</p>

        <dl className="preview__facts">
          <div>
            <dt className="label">Tools</dt>
            <dd className="preview__chips">
              {toolsFor(project.id).map((t) => (
                <span key={t.id} className="chip">
                  {t.name}
                </span>
              ))}
            </dd>
          </div>
          <div>
            <dt className="label">Live page</dt>
            <dd>{project.live_url || "—"}</dd>
          </div>
          {project.case_study_url && (
            <div>
              <dt className="label">Case study</dt>
              <dd>{project.case_study_url}</dd>
            </div>
          )}
        </dl>

        {images.length > 0 && (
          <>
            <p className="label preview__glabel">Project images · {images.length}</p>
            <div className="preview__gallery">
              {images.map((img) => (
                <img key={img.id} src={img.image_url} alt={img.alt_text} loading="lazy" />
              ))}
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}
