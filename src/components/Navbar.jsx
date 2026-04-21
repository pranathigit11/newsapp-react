import { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useBookmarks } from '../context/BookmarkContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { MAX_RECENT_SEARCHES } from '../utils/constants';
import '../styles/navbar.css';

/**
 * Navbar — Sticky glassmorphism header
 * Features: search with recent searches, theme toggle, bookmark count, auto-hide on scroll
 */
const Navbar = ({ onToggleSidebar }) => {
  const { theme, toggleTheme } = useTheme();
  const { bookmarks } = useBookmarks();
  const navigate = useNavigate();
  const location = useLocation();

  const [searchQuery, setSearchQuery] = useState('');
  const [showRecent, setShowRecent] = useState(false);
  const [recentSearches, setRecentSearches] = useLocalStorage('newswave-recent-searches', []);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const lastScrollY = useRef(0);
  const searchRef = useRef(null);

  // Auto-hide navbar on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollY.current && currentY > 100) {
        setNavHidden(true);
      } else {
        setNavHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close recent searches on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowRecent(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle search submit
  const handleSearch = useCallback(
    (query) => {
      const trimmed = (query || searchQuery).trim();
      if (!trimmed) return;

      // Save to recent searches
      setRecentSearches((prev) => {
        const filtered = prev.filter((s) => s !== trimmed);
        return [trimmed, ...filtered].slice(0, MAX_RECENT_SEARCHES);
      });

      setShowRecent(false);
      setMobileSearchOpen(false);
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    },
    [searchQuery, navigate, setRecentSearches]
  );

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
    if (e.key === 'Escape') {
      setShowRecent(false);
      setMobileSearchOpen(false);
    }
  };

  return (
    <>
      <nav
        className={`navbar ${navHidden ? 'navbar--hidden' : ''}`}
        aria-label="Main navigation"
      >
        {/* Left: Hamburger + Logo */}
        <div className="navbar__left">
          <button
            className="navbar__hamburger"
            onClick={onToggleSidebar}
            aria-label="Toggle sidebar"
          >
            ☰
          </button>
          <Link to="/" className="navbar__logo">
            <div className="navbar__logo-icon">N</div>
            <span className="gradient-text">NewsWave</span>
          </Link>
        </div>

        {/* Center: Search */}
        <div className="navbar__center" ref={searchRef}>
          <div className="navbar__search">
            <span className="navbar__search-icon">🔍</span>
            <input
              className="navbar__search-input"
              type="text"
              placeholder="Search news..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowRecent(true)}
              onKeyDown={handleKeyDown}
              aria-label="Search news articles"
              id="search-input"
            />
            {searchQuery && (
              <button
                className="navbar__search-clear"
                onClick={() => {
                  setSearchQuery('');
                  setShowRecent(false);
                }}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}

            {/* Recent Searches Dropdown */}
            <AnimatePresence>
              {showRecent && recentSearches.length > 0 && !searchQuery && (
                <motion.div
                  className="navbar__recent-searches"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="navbar__recent-title">Recent Searches</div>
                  {recentSearches.map((search, i) => (
                    <div
                      key={i}
                      className="navbar__recent-item"
                      onClick={() => {
                        setSearchQuery(search);
                        handleSearch(search);
                      }}
                    >
                      🕑 {search}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="navbar__right">
          {/* Mobile search toggle */}
          <button
            className="navbar__icon-btn"
            onClick={() => setMobileSearchOpen(true)}
            aria-label="Open search"
            style={{ display: 'none' }}
            id="mobile-search-btn"
          >
            🔍
          </button>

          {/* Theme Toggle */}
          <motion.button
            className="navbar__icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            id="theme-toggle"
            whileTap={{ scale: 0.85 }}
          >
            <motion.span
              key={theme}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 12 }}
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </motion.span>
          </motion.button>

          {/* Bookmarks */}
          <Link to="/bookmarks" className="navbar__icon-btn" aria-label="View bookmarks" id="bookmarks-nav">
            📑
            {bookmarks.length > 0 && (
              <motion.span
                className="navbar__bookmark-count"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {bookmarks.length}
              </motion.span>
            )}
          </Link>

          {/* Settings */}
          <Link
            to="/settings"
            className={`navbar__icon-btn ${location.pathname === '/settings' ? 'navbar__icon-btn--active' : ''}`}
            aria-label="Settings"
            id="settings-nav"
          >
            ⚙️
          </Link>
        </div>
      </nav>

      {/* Mobile Search Overlay */}
      <AnimatePresence>
        {mobileSearchOpen && (
          <motion.div
            className="navbar__mobile-search navbar__mobile-search--open"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <input
              className="navbar__mobile-search-input"
              type="text"
              placeholder="Search news..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
            />
            <button onClick={() => setMobileSearchOpen(false)}>Cancel</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
