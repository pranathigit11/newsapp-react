import { createContext, useContext, useCallback } from 'react';
import toast from 'react-hot-toast';
import { useLocalStorage } from '../hooks/useLocalStorage';

/**
 * Bookmark Context — Manages saved articles globally
 * Persists bookmarks in localStorage, provides add/remove/check helpers
 */
const BookmarkContext = createContext();

export function BookmarkProvider({ children }) {
  const [bookmarks, setBookmarks] = useLocalStorage('newswave-bookmarks', []);

  // Check if an article is bookmarked (by URL since it's unique)
  const isBookmarked = useCallback(
    (articleUrl) => bookmarks.some((b) => b.url === articleUrl),
    [bookmarks]
  );

  // Add an article to bookmarks
  const addBookmark = useCallback(
    (article) => {
      if (!isBookmarked(article.url)) {
        setBookmarks((prev) => [article, ...prev]);
        toast.success('Bookmarked!', {
          icon: '⭐',
          style: {
            borderRadius: '12px',
            background: 'var(--bg-secondary)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-glass)',
          },
        });
      }
    },
    [isBookmarked, setBookmarks]
  );

  // Remove an article from bookmarks
  const removeBookmark = useCallback(
    (articleUrl) => {
      setBookmarks((prev) => prev.filter((b) => b.url !== articleUrl));
      toast('Bookmark removed', {
        icon: '🗑️',
        style: {
          borderRadius: '12px',
          background: 'var(--bg-secondary)',
          color: 'var(--text-primary)',
          border: '1px solid var(--border-glass)',
        },
      });
    },
    [setBookmarks]
  );

  // Toggle bookmark
  const toggleBookmark = useCallback(
    (article) => {
      if (isBookmarked(article.url)) {
        removeBookmark(article.url);
      } else {
        addBookmark(article);
      }
    },
    [isBookmarked, addBookmark, removeBookmark]
  );

  return (
    <BookmarkContext.Provider
      value={{ bookmarks, isBookmarked, addBookmark, removeBookmark, toggleBookmark }}
    >
      {children}
    </BookmarkContext.Provider>
  );
}

/**
 * Hook to access bookmark context
 */
export function useBookmarks() {
  const context = useContext(BookmarkContext);
  if (!context) {
    throw new Error('useBookmarks must be used within a BookmarkProvider');
  }
  return context;
}
