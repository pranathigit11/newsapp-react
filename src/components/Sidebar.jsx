import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CATEGORIES } from '../utils/constants';
import '../styles/sidebar.css';

/**
 * Sidebar — Category navigation with active highlights
 * Collapsible on mobile with overlay backdrop
 */
const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();

  return (
    <>
      {/* Overlay backdrop for mobile */}
      <div
        className={`sidebar__overlay ${isOpen ? 'sidebar__overlay--visible' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}
        aria-label="Category navigation"
      >
        {/* Categories */}
        <div className="sidebar__section-title">Categories</div>
        <nav className="sidebar__nav">
          {CATEGORIES.map((cat, index) => {
            const path = cat.id === 'general' ? '/' : `/category/${cat.id}`;
            const isActive =
              cat.id === 'general'
                ? location.pathname === '/'
                : location.pathname === `/category/${cat.id}`;

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05, type: 'spring', stiffness: 200 }}
              >
                <NavLink
                  to={path}
                  className={`sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
                  onClick={onClose}
                  id={`sidebar-cat-${cat.id}`}
                >
                  <span className="sidebar__icon">{cat.icon}</span>
                  {cat.label}
                </NavLink>
              </motion.div>
            );
          })}
        </nav>

        <div className="sidebar__divider" />

        {/* Quick Links */}
        <div className="sidebar__section-title">Quick Links</div>
        <div className="sidebar__quick-links">
          <NavLink
            to="/bookmarks"
            className={`sidebar__link ${location.pathname === '/bookmarks' ? 'sidebar__link--active' : ''}`}
            onClick={onClose}
          >
            <span className="sidebar__icon">⭐</span>
            Bookmarks
          </NavLink>
          <NavLink
            to="/settings"
            className={`sidebar__link ${location.pathname === '/settings' ? 'sidebar__link--active' : ''}`}
            onClick={onClose}
          >
            <span className="sidebar__icon">⚙️</span>
            Settings
          </NavLink>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
