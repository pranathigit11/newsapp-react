/**
 * Loader — Simple spinner for loading states
 */
const Loader = ({ text = 'Loading...' }) => {
  return (
    <div className="page-loader" role="status" aria-label="Loading">
      <div className="spinner" />
      <p className="page-loader__text">{text}</p>
    </div>
  );
};

export default Loader;
