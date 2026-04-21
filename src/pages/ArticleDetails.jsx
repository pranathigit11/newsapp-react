import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getImageUrl, formatDate } from '../utils/helpers';
import BookmarkButton from '../components/BookmarkButton';
import ShareButtons from '../components/ShareButtons';
import ErrorMessage from '../components/ErrorMessage';

/**
 * ArticleDetails — Full article view with shared layout animation
 * Retrieves the article from sessionStorage (set by the card/modal click)
 */
const ArticleDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [imageError, setImageError] = useState(false);

  // Retrieve article from sessionStorage
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem('newswave-current-article');
      if (stored) {
        setArticle(JSON.parse(stored));
      }
    } catch {
      setArticle(null);
    }
  }, [id]);

  if (!article) {
    return (
      <ErrorMessage
        icon="🔎"
        title="Article not found"
        message="This article could not be loaded. Please go back and try again."
        onRetry={() => navigate(-1)}
      />
    );
  }

  return (
    <motion.article
      className="article-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    >
      {/* Back Button */}
      <motion.button
        className="article-page__back"
        onClick={() => navigate(-1)}
        whileHover={{ x: -4 }}
        whileTap={{ scale: 0.95 }}
      >
        ← Back
      </motion.button>

      {/* Article Image */}
      {!imageError && (
        <motion.img
          className="article-page__image"
          src={getImageUrl(article.urlToImage)}
          alt={article.title}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          onError={() => setImageError(true)}
        />
      )}

      {/* Source */}
      {article.source?.name && (
        <motion.div
          className="article-page__source"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          {article.source.name}
        </motion.div>
      )}

      {/* Title */}
      <motion.h1
        className="article-page__title"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        {article.title}
      </motion.h1>

      {/* Meta */}
      <motion.div
        className="article-page__meta"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <span className="article-page__meta-item">
          🕐 {formatDate(article.publishedAt)}
        </span>
        {article.author && (
          <span className="article-page__meta-item">
            ✍️ {article.author}
          </span>
        )}
        <BookmarkButton article={article} />
      </motion.div>

      {/* Content */}
      <motion.div
        className="article-page__content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
      >
        <p>{article.description}</p>
        {article.content && (
          <p>{article.content.replace(/\[\+\d+ chars\]/, '')}</p>
        )}
      </motion.div>

      {/* Read Full Article CTA */}
      <motion.a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="article-page__read-more"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Read Full Article on {article.source?.name || 'Source'} →
      </motion.a>

      {/* Share */}
      <motion.div
        className="article-page__share"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45 }}
      >
        <p className="article-page__share-title">Share this article</p>
        <ShareButtons url={article.url} title={article.title} />
      </motion.div>
    </motion.article>
  );
};

export default ArticleDetails;
