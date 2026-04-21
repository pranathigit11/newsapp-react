import { useState, useCallback, useMemo, lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fetchTopHeadlines } from '../services/newsApi';
import { useFetch } from '../hooks/useFetch';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { usePreferences } from '../context/PreferencesContext';
import NewsCard, { NewsCardSkeleton } from '../components/NewsCard';
import FeaturedArticle from '../components/FeaturedArticle';
import BreakingTicker from '../components/BreakingTicker';
import Modal from '../components/Modal';
import ErrorMessage from '../components/ErrorMessage';
import Loader from '../components/Loader';
import { API_PAGE_SIZE } from '../utils/constants';
import { getImageUrl, truncate, formatDate } from '../utils/helpers';

// Lazy load the 3D hero scene for performance
const HeroScene = lazy(() => import('../components/HeroScene'));

/**
 * Home Page — Main landing page with 3D hero, breaking ticker, trending, and headlines grid
 */
const Home = () => {
  const navigate = useNavigate();
  const { preferences } = usePreferences();
  const [page, setPage] = useState(1);
  const [allArticles, setAllArticles] = useState([]);
  const [modalArticle, setModalArticle] = useState(null);

  // Fetch top headlines
  const { data, loading, error, refetch } = useFetch(
    async () => {
      const result = await fetchTopHeadlines(preferences.country, '', page, API_PAGE_SIZE);
      if (page === 1) {
        setAllArticles(result.articles);
      } else {
        setAllArticles((prev) => [...prev, ...result.articles]);
      }
      return result;
    },
    [preferences.country, page]
  );

  const totalResults = data?.totalResults || 0;
  const hasMore = allArticles.length < totalResults;

  // Load more handler
  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      setPage((p) => p + 1);
    }
  }, [loading, hasMore]);

  // Infinite scroll sentinel
  const sentinelRef = useInfiniteScroll(loadMore, hasMore, loading);

  // Split articles: first for featured, rest for grid
  const featuredArticle = useMemo(() => allArticles[0] || null, [allArticles]);
  const gridArticles = useMemo(() => allArticles.slice(1), [allArticles]);
  const trendingArticles = useMemo(() => allArticles.slice(1, 7), [allArticles]);

  // Handle card click — open modal preview
  const handleCardClick = useCallback((article) => {
    setModalArticle(article);
  }, []);

  // Handle featured / modal "read more" — navigate to article page
  const handleReadArticle = useCallback(
    (article) => {
      // Store article in sessionStorage for the detail page to retrieve
      sessionStorage.setItem('newswave-current-article', JSON.stringify(article));
      const id = encodeURIComponent(btoa(article.url || article.title).slice(0, 30));
      navigate(`/article/${id}`);
    },
    [navigate]
  );

  return (
    <div>
      {/* 3D Hero Section */}
      <div className="hero" style={{ cursor: featuredArticle ? 'pointer' : 'default' }}>
        {/* 3D Canvas Background */}
        <div className="hero__canvas-wrapper">
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </div>

        {/* Gradient overlay */}
        <div className="hero__overlay" />

        {/* Hero Content */}
        <div className="hero__content">
          <motion.div
            className="hero__label"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            <span className="hero__label-dot" />
            Top Headlines
          </motion.div>

          <motion.h1
            className="hero__title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
          >
            Stay Informed with{' '}
            <span className="gradient-text">NewsWave</span>
          </motion.h1>

          <motion.p
            className="hero__description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Your modern gateway to the world's top stories. Real-time headlines,
            curated categories, and a stunning reading experience.
          </motion.p>

          <motion.a
            href="#headlines"
            className="hero__cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{ textDecoration: 'none' }}
          >
            Explore Headlines ↓
          </motion.a>
        </div>
      </div>

      {/* API Error (shown below hero so 3D globe is always visible) */}
      {error && allArticles.length === 0 && (
        <ErrorMessage
          title="Failed to load news"
          message={error}
          onRetry={() => { setPage(1); refetch(); }}
        />
      )}

      {/* Breaking News Ticker */}
      {allArticles.length > 0 && <BreakingTicker articles={allArticles} />}

      {/* Trending Section (horizontal scroll) */}
      {trendingArticles.length > 0 && (
        <section className="trending">
          <h2 className="section-title">🔥 Trending Now</h2>
          <div className="trending__scroll">
            {trendingArticles.map((article, i) => (
              <motion.div
                key={article.url + i}
                className="trending__card"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08, type: 'spring', stiffness: 100 }}
                onClick={() => handleCardClick(article)}
              >
                <img
                  className="trending__card-image"
                  src={getImageUrl(article.urlToImage)}
                  alt={article.title}
                  loading="lazy"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <div className="trending__card-body">
                  <h3 className="trending__card-title">{truncate(article.title, 70)}</h3>
                  <p className="trending__card-meta">
                    {article.source?.name} • {formatDate(article.publishedAt)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Featured Article */}
      {featuredArticle && (
        <section style={{ marginBottom: 32 }}>
          <h2 className="section-title">⭐ Featured</h2>
          <FeaturedArticle article={featuredArticle} onClick={handleReadArticle} />
        </section>
      )}

      {/* Headlines Grid */}
      <section id="headlines">
        <h2 className="section-title">📰 Top Headlines</h2>

        {/* Initial loading */}
        {loading && allArticles.length === 0 ? (
          <div className="news-grid">
            {Array.from({ length: 6 }).map((_, i) => (
              <NewsCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="news-grid">
            {gridArticles.map((article, i) => (
              <NewsCard
                key={article.url + i}
                article={article}
                index={i}
                onClick={handleCardClick}
              />
            ))}
          </div>
        )}

        {/* Load More / Infinite scroll sentinel */}
        {hasMore && (
          <div className="load-more" ref={sentinelRef}>
            {loading && allArticles.length > 0 ? (
              <Loader text="Loading more articles..." />
            ) : (
              <motion.button
                className="load-more__btn"
                onClick={loadMore}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Load More Articles
              </motion.button>
            )}
          </div>
        )}

        {/* No more articles */}
        {!hasMore && allArticles.length > 0 && (
          <p style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>
            You've reached the end of the headlines ✨
          </p>
        )}
      </section>

      {/* Article Preview Modal */}
      {modalArticle && (
        <Modal article={modalArticle} onClose={() => setModalArticle(null)} />
      )}
    </div>
  );
};

export default Home;
