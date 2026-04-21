import { useState, useCallback, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { searchNews } from '../services/newsApi';
import { useDebounce } from '../hooks/useDebounce';
import { useFetch } from '../hooks/useFetch';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { useLocalStorage } from '../hooks/useLocalStorage';
import NewsCard, { NewsCardSkeleton } from '../components/NewsCard';
import Modal from '../components/Modal';
import ErrorMessage from '../components/ErrorMessage';
import Loader from '../components/Loader';
import { API_PAGE_SIZE, MAX_RECENT_SEARCHES } from '../utils/constants';

/**
 * Search Page — Shows search results with keyword highlighting
 * Supports recent searches and debounced live results
 */
const Search = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get('q') || '';

  const [page, setPage] = useState(1);
  const [allArticles, setAllArticles] = useState([]);
  const [modalArticle, setModalArticle] = useState(null);
  const [recentSearches] = useLocalStorage('newswave-recent-searches', []);

  const debouncedQuery = useDebounce(query, 300);

  // Reset on query change
  useEffect(() => {
    setPage(1);
    setAllArticles([]);
  }, [debouncedQuery]);

  // Fetch search results
  const { data, loading, error, refetch } = useFetch(
    async () => {
      if (!debouncedQuery) return { articles: [], totalResults: 0 };
      const result = await searchNews(debouncedQuery, page, API_PAGE_SIZE);
      if (page === 1) {
        setAllArticles(result.articles);
      } else {
        setAllArticles((prev) => [...prev, ...result.articles]);
      }
      return result;
    },
    [debouncedQuery, page],
    !!debouncedQuery
  );

  const totalResults = data?.totalResults || 0;
  const hasMore = allArticles.length < totalResults;

  const loadMore = useCallback(() => {
    if (!loading && hasMore) setPage((p) => p + 1);
  }, [loading, hasMore]);

  const sentinelRef = useInfiniteScroll(loadMore, hasMore, loading);

  const handleCardClick = useCallback((article) => {
    setModalArticle(article);
  }, []);

  const handleRecentClick = (searchTerm) => {
    navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
  };

  return (
    <div>
      {/* Search Header */}
      <motion.div
        className="search-page__header"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {query ? (
          <>
            <h1 className="search-page__query">
              Results for "<span className="gradient-text">{query}</span>"
            </h1>
            {data && (
              <p className="search-page__count">
                {totalResults > 0
                  ? `Found ${totalResults.toLocaleString()} articles`
                  : 'No articles found'}
              </p>
            )}
          </>
        ) : (
          <>
            <h1 className="search-page__query">🔍 Search News</h1>
            <p className="search-page__count">
              Use the search bar above to find articles
            </p>
          </>
        )}
      </motion.div>

      {/* Recent Searches (shown when no query) */}
      {!query && recentSearches.length > 0 && (
        <motion.div
          className="search-page__recent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <p className="search-page__recent-title">Recent Searches</p>
          <div className="search-page__recent-tags">
            {recentSearches.map((term, i) => (
              <motion.button
                key={term}
                className="search-page__recent-tag"
                onClick={() => handleRecentClick(term)}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                🕑 {term}
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Error */}
      {error && allArticles.length === 0 && (
        <ErrorMessage
          title="Search failed"
          message={error}
          onRetry={refetch}
        />
      )}

      {/* Loading */}
      {loading && allArticles.length === 0 && query ? (
        <div className="news-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <NewsCardSkeleton key={i} />
          ))}
        </div>
      ) : allArticles.length === 0 && query && !loading ? (
        <ErrorMessage
          icon="🔍"
          title="No results found"
          message={`No articles match "${query}". Try different keywords.`}
        />
      ) : (
        <div className="news-grid">
          {allArticles.map((article, i) => (
            <NewsCard
              key={article.url + i}
              article={article}
              index={i}
              onClick={handleCardClick}
              highlightQuery={query}
            />
          ))}
        </div>
      )}

      {/* Load More */}
      {hasMore && (
        <div className="load-more" ref={sentinelRef}>
          {loading ? (
            <Loader text="Loading more results..." />
          ) : (
            <motion.button
              className="load-more__btn"
              onClick={loadMore}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Load More Results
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

export default Search;
