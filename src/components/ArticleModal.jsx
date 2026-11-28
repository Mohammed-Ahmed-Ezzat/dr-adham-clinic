import { useEffect } from 'react';

export default function ArticleModal({ article, onClose }) {
  useEffect(() => {
    if (!article) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="modal-backdrop open"
      id="articleModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button
          type="button"
          className="modal-close"
          id="modalClose"
          aria-label="إغلاق"
          onClick={onClose}
        >
          ×
        </button>
        <span className="post-cat" id="modalCat">
          {article.cat} • {article.time}
        </span>
        <h3 id="modalTitle">{article.title}</h3>
        <div className="modal-body" id="modalBody">
          {article.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="modal-disclaimer">
          تنبيه طبي: هذه المعلومات للتوعية العامة فقط ولا تغني عن الكشف الإكلينيكي المباشر لدى
          الطبيب المختص.
        </div>
        <div className="modal-actions">
          <a href="#book" className="btn btn-primary btn-sm" id="modalBookBtn" onClick={onClose}>
            احجز استشارة الآن
          </a>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            id="modalCancelBtn"
            onClick={onClose}
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
}
