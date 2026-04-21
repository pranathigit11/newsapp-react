import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBookmarks } from '../context/BookmarkContext';
import NewsCard from '../components/NewsCard';
import Modal from '../components/Modal';

/**
 * Bookmarks Page — Displays all saved articles
 * Supports removal with animated exit and modal preview
 */
const Bookmarks = () => {
  const { bookmarks, removeBookmark } = useBookmarks();
  const [modalArticle, setModalArticle] = useState(null);

  const handleCardClick = useCallback((article) => {
    setModalArticle(article);
  }, []);

  const handleClearAll = () => {
    if (window.confirm('Remove all bookmarks? This cannot be undone.')) {
      bookmarks.forEach((b) => removeBookmark(b.url));
    }
  };

  return (
    <div>
      {/* Header */}
      <motion.div
        className="bookmarks-page__header"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="section-title">⭐ Your Bookmarks</h1>
        {bookmarks.length > 0 && (
          <motion.button
            className="bookmarks-page__clear"
            onClick={handleClearAll}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Clear All ({bookmarks.length})
          </motion.button>
        )}
      </motion.div>

      {/* Bookmarks Grid */}
      {bookmarks.length === 0 ? (
        <motion.div
          className="empty-state"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 100 }}
        >
          <span className="empty-state-icon">📑</span>
          <h2 className="empty-state-title">No bookmarks yet</h2>
          <p className="empty-state-text">
            Start saving articles by clicking the bookmark button on any news card.
            They'll appear here for easy access.
          </p>
        </motion.div>
      ) : (
        <div className="news-grid">
          <AnimatePresence>
            {bookmarks.map((article, i) => (
              <motion.div
                key={article.url}
                exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                layout
              >
                <NewsCard
                  article={article}
                  index={i}
                  onClick={handleCardClick}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Modal */}
      {modalArticle && (
        <Modal article={modalArticle} onClose={() => setModalArticle(null)} />
      )}
    </div>
  );
};

export default Bookmarks;
