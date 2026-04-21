import { motion } from 'framer-motion';
import { useBookmarks } from '../context/BookmarkContext';

/**
 * BookmarkButton — Animated toggle button for bookmarking articles
 * Shows filled star when bookmarked, hollow when not
 */
const BookmarkButton = ({ article }) => {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const active = isBookmarked(article?.url);

  const handleClick = (e) => {
    e.stopPropagation(); // Prevent card click
    e.preventDefault();
    if (article) toggleBookmark(article);
  };

  return (
    <motion.button
      className={`bookmark-btn ${active ? 'bookmark-btn--active' : ''}`}
      onClick={handleClick}
      whileTap={{ scale: 0.8 }}
      aria-label={active ? 'Remove bookmark' : 'Add bookmark'}
      title={active ? 'Remove bookmark' : 'Save article'}
    >
      <motion.span
        key={active ? 'filled' : 'empty'}
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      >
        {active ? '★' : '☆'}
      </motion.span>
    </motion.button>
  );
};

export default BookmarkButton;
