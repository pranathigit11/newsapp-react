import { truncate } from '../utils/helpers';

/**
 * BreakingTicker — Horizontal scrolling news ticker
 * Shows top headlines in a marquee-style animation
 */
const BreakingTicker = ({ articles = [] }) => {
  if (!articles.length) return null;

  // Take first 6 articles for the ticker
  const tickerItems = articles.slice(0, 6);

  return (
    <div className="ticker" aria-label="Breaking news ticker">
      <span className="ticker__label">🔴 BREAKING</span>
      <div className="ticker__track">
        {/* Duplicate items for seamless loop */}
        {[...tickerItems, ...tickerItems].map((article, i) => (
          <span key={i} className="ticker__item">
            {truncate(article.title, 80)}
            <span className="ticker__separator">•</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default BreakingTicker;
