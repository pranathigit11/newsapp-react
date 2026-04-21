import { motion } from 'framer-motion';

/**
 * ErrorMessage — Displays API errors, network issues, and empty states
 * Supports retry callback
 */
const ErrorMessage = ({ title, message, onRetry, icon = '⚠️' }) => {
  return (
    <motion.div
      className="error-message"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 150, damping: 20 }}
    >
      <span className="error-message__icon">{icon}</span>
      <h3 className="error-message__title">{title || 'Something went wrong'}</h3>
      <p className="error-message__text">
        {message || 'An unexpected error occurred. Please try again.'}
      </p>
      {onRetry && (
        <motion.button
          className="error-message__retry"
          onClick={onRetry}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          🔄 Try Again
        </motion.button>
      )}
    </motion.div>
  );
};

export default ErrorMessage;
