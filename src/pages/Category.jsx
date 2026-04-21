import { useState, useCallback, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fetchTopHeadlines } from '../services/newsApi';
import { useFetch } from '../hooks/useFetch';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { usePreferences } from '../context/PreferencesContext';
import NewsCard, { NewsCardSkeleton } from '../components/NewsCard';
import Modal from '../components/Modal';
import ErrorMessage from '../components/ErrorMessage';
import Loader from '../components/Loader';
import { CATEGORIES, API_PAGE_SIZE } from '../utils/constants';

/**
 * Category Page — Shows news filtered by a specific category
 */
const Category = () => {
  const { category } = useParams();
  const { preferences } = usePreferences();
  const [page, setPage] = useState(1);
  const [allArticles, setAllArticles] = useState([]);
  const [modalArticle, setModalArticle] = useState(null);

  // Find category metadata
  const categoryInfo = useMemo(
    () => CATEGORIES.find((c) => c.id === category) || { label: category, icon: '📰' },
    [category]
  );

  // Reset articles when category changes
  const { data, loading, error, refetch } = useFetch(
    async () => {
      const result = await fetchTopHeadlines(preferences.country, category, page, API_PAGE_SIZE);
      if (page === 1) {
        setAllArticles(result.articles);
      } else {
        setAllArticles((prev) => [...prev, ...result.articles]);
      }
      return result;
    },
    [preferences.country, category, page]
  );

  // Reset page when category changes
  useMemo(() => {
    setPage(1);
    setAllArticles([]);
  }, [category]);

  const totalResults = data?.totalResults || 0;
  const hasMore = allArticles.length < totalResults;

  const loadMore = useCallback(() => {
    if (!loading && hasMore) setPage((p) => p + 1);
  }, [loading, hasMore]);

  const sentinelRef = useInfiniteScroll(loadMore, hasMore, loading);

  const handleCardClick = useCallback((article) => {
    setModalArticle(article);
  }, []);

  if (error && allArticles.length === 0) {
    return (
      <ErrorMessage
        title={`Failed to load ${categoryInfo.label} news`}
        message={error}
        onRetry={() => { setPage(1); refetch(); }}
      />
    );
  }

  return (
    <div>
      {/* Category Header */}
      <motion.div
        className="category-page__header"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: 'spring', stiffness: 100 }}
      >
        <span className="category-page__icon">{categoryInfo.icon}</span>
        <h1 className="category-page__title">{categoryInfo.label}</h1>
      </motion.div>

      {/* Loading State */}
      {loading && allArticles.length === 0 ? (
        <div className="news-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <NewsCardSkeleton key={i} />
          ))}
        </div>
      ) : allArticles.length === 0 ? (
        <ErrorMessage
          icon="📭"
          title="No articles found"
          message={`No ${categoryInfo.label} news found for your region. Try changing your country in Settings.`}
        />
      ) : (
        <div className="news-grid">
          {allArticles.map((article, i) => (
            <NewsCard
              key={article.url + i}
              article={article}
              index={i}
              onClick={handleCardClick}
            />
          ))}
        </div>
      )}

      {/* Load More */}
      {hasMore && (
        <div className="load-more" ref={sentinelRef}>
          {loading ? (
            <Loader text="Loading more..." />
          ) : (
            <motion.button
              className="load-more__btn"
              onClick={loadMore}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Load More
            </motion.button>
          )}
        </div>
      )}

      {/* Modal */}
      {modalArticle && (
        <Modal article={modalArticle} onClose={() => setModalArticle(null)} />
      )}
    </div>
  );
};

export default Category;
