import PropTypes from "prop-types";
import Button from "./Button";

export default function MovieNotice({ children, retry, loading = false }) {
  return (
    <div className="movie-notice">
      <p role="status" className={loading ? "movie-notice__loading" : undefined}>
        {loading && <span className="movie-notice__spinner" aria-hidden="true" />}
        {children}
      </p>
      {retry && <Button text="Повторить" variant="outline" onClick={retry} />}
    </div>
  );
}

MovieNotice.propTypes = {
  children: PropTypes.node.isRequired,
  loading: PropTypes.bool,
  retry: PropTypes.func,
};
