import { getShareUrls } from '../utils/helpers';

/**
 * ShareButtons — Social media sharing buttons
 * Opens share dialogs for Twitter, WhatsApp, LinkedIn, Facebook
 */
const ShareButtons = ({ url, title }) => {
  if (!url) return null;

  const shares = getShareUrls(url, title);

  return (
    <div className="share-buttons">
      <a
        href={shares.twitter}
        target="_blank"
        rel="noopener noreferrer"
        className="share-btn share-btn--twitter"
        aria-label="Share on Twitter"
      >
        𝕏 Twitter
      </a>
      <a
        href={shares.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="share-btn share-btn--whatsapp"
        aria-label="Share on WhatsApp"
      >
        💬 WhatsApp
      </a>
      <a
        href={shares.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="share-btn share-btn--linkedin"
        aria-label="Share on LinkedIn"
      >
        🔗 LinkedIn
      </a>
      <a
        href={shares.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className="share-btn share-btn--facebook"
        aria-label="Share on Facebook"
      >
        📘 Facebook
      </a>
    </div>
  );
};

export default ShareButtons;
