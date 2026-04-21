import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useBookmarks } from '../context/BookmarkContext';
import { useTilt } from '../hooks/useTilt';
import { formatDate, truncate, getImageUrl, getArticleId } from '../utils/helpers';
import BookmarkButton from './BookmarkButton';
import '../styles/newscard.css';

/**
 * NewsCard — Glassmorphism article card with 3D tilt, hover animation, and bookmark
 * Supports both regular and skeleton (loading) states
 */
const NewsCard = React.memo(({ article, index = 0, onClick, highlightQuery }) => {
  const [imageError, setImageError] = useState(false);
  const { onMouseMove, onMouseLeave } = useTilt(6);

  if (!article) return null;

  const imageUrl = getImageUrl(article.urlToImage);

  // Framer Motion variants for staggered entrance
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
        delay: index * 0.06,
      },
    },
  };

  return (
    <motion.article
      className="news-card"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -4 }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onClick={() => onClick?.(article)}
      role="article"
      aria-label={article.title}
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick?.(article)}
    >
      {/* Image */}
      <div className="news-card__image-wrapper">
        {!imageError ? (
          <img
            className="news-card__image"
            src={imageUrl}
            alt={article.title || 'News article'}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="news-card__image-fallback">📰</div>
        )}

        {/* Source badge */}
        {article.source?.name && (
          <span className="news-card__source-badge">{article.source.name}</span>
        )}

        {/* Bookmark button */}
        <div className="news-card__bookmark-btn">
          <BookmarkButton article={article} />
        </div>
      </div>

      {/* Body */}
      <div className="news-card__body">
        <h3
          className="news-card__title"
          dangerouslySetInnerHTML={
            highlightQuery
              ? { __html: highlightText(article.title, highlightQuery) }
              : undefined
          }
        >
          {!highlightQuery ? truncate(article.title, 100) : undefined}
        </h3>

        <p className="news-card__description">
          {truncate(article.description, 120)}
        </p>

        <div className="news-card__meta">
          <span className="news-card__date">
            🕐 {formatDate(article.publishedAt)}
          </span>
          {article.author && (
            <span>{truncate(article.author, 20)}</span>
          )}
        </div>
      </div>
    </motion.article>
  );
});

// Helper for highlight (imported separately to avoid circular deps when used inline)
function highlightText(text, query) {
  if (!text || !query) return text || '';
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  return text.replace(regex, '<mark class="search-highlight">$1</mark>');
}

/**
 * NewsCardSkeleton — Loading placeholder for NewsCard
 */
export const NewsCardSkeleton = () => (
  <div className="news-card news-card--skeleton" aria-hidden="true">
    <div className="news-card__image-wrapper">
      <div className="skeleton skeleton-image" />
    </div>
    <div className="news-card__body">
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-desc" />
      <div className="skeleton skeleton-desc" style={{ width: '60%' }} />
      <div className="skeleton skeleton-meta" style={{ marginTop: '8px' }} />
    </div>
  </div>
);

NewsCard.displayName = 'NewsCard';

export default NewsCard;
