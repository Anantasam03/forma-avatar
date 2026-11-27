import { useEffect } from "react";

function PreviewModal({ isOpen, src, styleLabel, size, format, onClose, onDownload, onCopyUrl }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !src) return null;

  return (
    <div className="preview-modal-backdrop" onClick={onClose}>
      <section
        className="preview-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="preview-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="preview-modal-header">
          <div>
            <span className="studio-kicker">AVATAR PREVIEW</span>
            <h2 id="preview-modal-title">{styleLabel} · {size}px · {format.toUpperCase()}</h2>
          </div>
          <button className="preview-modal-close" type="button" onClick={onClose} aria-label="Close preview">
            <i className="ri-close-line" aria-hidden="true" />
          </button>
        </div>
        <div className="preview-modal-image">
          <img src={src} alt="Large preview of your generated avatar" />
        </div>
        <p>Looking good? Download it or copy the direct image link.</p>
        <div className="preview-modal-actions">
          <button type="button" className="action-button download-button" onClick={onCopyUrl}>
            <i className="ri-file-copy-line" aria-hidden="true" /> Copy link
          </button>
          <button type="button" className="action-button generate-button" onClick={onDownload}>
            <i className="ri-download-2-line" aria-hidden="true" /> Download
          </button>
        </div>
      </section>
    </div>
  );
}

export default PreviewModal;
