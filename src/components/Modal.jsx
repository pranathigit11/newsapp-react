import { motion, AnimatePresence } from 'framer-motion';
import { formatDate, getImageUrl, truncate } from '../utils/helpers';
import BookmarkButton from './BookmarkButton';
import ShareButtons from './ShareButtons';
import '../styles/modal.css';

/**
 * Modal — Quick article preview overlay
 * Glassmorphism backdrop with animated enter/exit
 */
const Modal = ({ article, onClose }) => {
  if (!article) return null;

  // Close on backdrop click
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  // Close on Escape key
  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onClose();
  };

  return (
    <AnimatePresence>
      {article && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleBackdropClick}
          onKeyDown={handleKeyDown}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label="Article preview"
        >
          <motion.div
            className="modal"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          >
            {/* Image */}
            <div className="modal__image-wrapper">
              <img
                className="modal__image"
                src={getImageUrl(article.urlToImage)}
                alt={article.title}
                loading="lazy"
              />
              <button className="modal__close" onClick={onClose} aria-label="Close preview">
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="modal__body">
              {article.source?.name && (
                <div className="modal__source">{article.source.name}</div>
              )}

              <h2 className="modal__title">{article.title}</h2>

              <div className="modal__meta">
                <span>🕐 {formatDate(article.publishedAt)}</span>
                {article.author && <span>✍️ {article.author}</span>}
              </div>

              <p className="modal__description">
                {article.description || article.content || 'No description available.'}
              </p>

              <div className="modal__actions">
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ textDecoration: 'none' }}
                >
                  Read Full Article →
                </a>
                <BookmarkButton article={article} />
              </div>

              <div style={{ marginTop: 20 }}>
                <ShareButtons url={article.url} title={article.title} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
