import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useTheme } from '../context/ThemeContext';
import { usePreferences } from '../context/PreferencesContext';
import { CATEGORIES, COUNTRIES } from '../utils/constants';
import '../styles/settings.css';

/**
 * Settings Page — User preferences for country, category, and theme
 * All settings are persisted to localStorage automatically
 */
const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const { preferences, updatePreference, resetPreferences } = usePreferences();

  const handleCountryChange = (e) => {
    updatePreference('country', e.target.value);
    toast.success('Country updated!', {
      icon: '🌍',
      style: {
        borderRadius: '12px',
        background: 'var(--bg-secondary)',
        color: 'var(--text-primary)',
        border: '1px solid var(--border-glass)',
      },
    });
  };

  const handleCategoryChange = (e) => {
    updatePreference('category', e.target.value);
    toast.success('Default category updated!', {
      icon: '🏷️',
      style: {
        borderRadius: '12px',
        background: 'var(--bg-secondary)',
        color: 'var(--text-primary)',
        border: '1px solid var(--border-glass)',
      },
    });
  };

  const handleReset = () => {
    if (window.confirm('Reset all preferences to default?')) {
      resetPreferences();
      toast.success('Preferences reset to defaults', {
        icon: '🔄',
        style: {
          borderRadius: '12px',
          background: 'var(--bg-secondary)',
          color: 'var(--text-primary)',
          border: '1px solid var(--border-glass)',
        },
      });
    }
  };

  return (
    <motion.div
      className="settings-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    >
      <h1 className="settings-page__title">⚙️ Settings</h1>
      <p className="settings-page__subtitle">
        Customize your NewsWave experience. Changes are saved automatically.
      </p>

      {/* Appearance Section */}
      <motion.div
        className="settings__section"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h3 className="settings__section-title">Appearance</h3>

        <div className="settings__row">
          <div>
            <div className="settings__label">Dark Mode</div>
            <div className="settings__label-desc">
              Toggle between dark and light themes
            </div>
          </div>
          <button
            className={`settings__toggle ${theme === 'dark' ? 'settings__toggle--active' : ''}`}
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            id="settings-theme-toggle"
          >
            <div className="settings__toggle-knob" />
          </button>
        </div>
      </motion.div>

      {/* Region Section */}
      <motion.div
        className="settings__section"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="settings__section-title">Region & Content</h3>

        <div className="settings__row">
          <div>
            <div className="settings__label">Country</div>
            <div className="settings__label-desc">
              Get news from your preferred country
            </div>
          </div>
          <select
            className="settings__select"
            value={preferences.country}
            onChange={handleCountryChange}
            aria-label="Select country"
            id="settings-country"
          >
            {COUNTRIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.flag} {c.label}
              </option>
            ))}
          </select>
        </div>

        <div className="settings__row">
          <div>
            <div className="settings__label">Default Category</div>
            <div className="settings__label-desc">
              Your preferred news category for the home page
            </div>
          </div>
          <select
            className="settings__select"
            value={preferences.category}
            onChange={handleCategoryChange}
            aria-label="Select default category"
            id="settings-category"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.icon} {cat.label}
              </option>
            ))}
          </select>
        </div>
      </motion.div>

      {/* About Section */}
      <motion.div
        className="settings__section"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="settings__section-title">About</h3>

        <div className="settings__row">
          <div>
            <div className="settings__label">NewsWave</div>
            <div className="settings__label-desc">
              Version 1.0.0 • Powered by NewsAPI
            </div>
          </div>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Made with ❤️
          </span>
        </div>
      </motion.div>

      {/* Reset */}
      <motion.button
        className="settings__reset"
        onClick={handleReset}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        🔄 Reset All Preferences
      </motion.button>
    </motion.div>
  );
};

export default Settings;
