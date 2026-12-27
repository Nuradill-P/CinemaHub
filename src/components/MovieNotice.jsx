import PropTypes from "prop-types";
import Button from "./Button";

export default function MovieNotice({ children, retry }) {
  return (
    <div className="movie-notice">
      <p role="status">{children}</p>
      {retry && <Button text="Повторить" variant="outline" onClick={retry} />}
    </div>
  );
}

MovieNotice.propTypes = {
  children: PropTypes.node.isRequired,
  retry: PropTypes.func,
};
