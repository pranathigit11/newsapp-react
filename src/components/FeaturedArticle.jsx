import { useState } from 'react';
import { motion } from 'framer-motion';
import { formatDate, truncate, getImageUrl } from '../utils/helpers';
import BookmarkButton from './BookmarkButton';
import '../styles/hero.css';

/**
 * FeaturedArticle — Large hero card for the top headline
 * Gradient overlay with animated text reveal
 */
const FeaturedArticle = ({ article, onClick }) => {
  const [imageError, setImageError] = useState(false);

  if (!article) return null;

  const imageUrl = getImageUrl(article.urlToImage);

  return (
    <motion.div
      className="hero"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 80, damping: 20 }}
      onClick={() => onClick?.(article)}
      style={{ cursor: 'pointer', position: 'relative' }}
    >
      {/* Background image */}
      {!imageError && (
        <img
          src={imageUrl}
          alt=""
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0,
          }}
          loading="lazy"
          onError={() => setImageError(true)}
        />
      )}

      {/* Gradient overlay */}
      <div className="hero__overlay" />

      {/* Content */}
      <div className="hero__content">
        <motion.div
          className="hero__label"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="hero__label-dot" />
          {article.source?.name || 'Top Story'}
        </motion.div>

        <motion.h2
          className="hero__title"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
        >
          {truncate(article.title, 120)}
        </motion.h2>

        <motion.p
          className="hero__description"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {truncate(article.description, 180)}
        </motion.p>

        <motion.div
          style={{ display: 'flex', alignItems: 'center', gap: 12 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <span className="hero__cta">
            Read Full Story →
          </span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {formatDate(article.publishedAt)}
          </span>
        </motion.div>
      </div>

      {/* Bookmark */}
      <div style={{ position: 'absolute', top: 16, right: 16, zIndex: 3 }}>
        <BookmarkButton article={article} />
      </div>
    </motion.div>
  );
};

export default FeaturedArticle;
