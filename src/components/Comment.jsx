import PropTypes from "prop-types";

/**
 * Отзыв зрителя на фильм.
 * Props: authorName, authorRole, avatar, text, date
 */
function Comment({ authorName, authorRole, avatar, text, date }) {
  return (
    <div className="comment">
      <img src={avatar} alt="" width={40} height={40} />
      <div>
        <strong>{authorName}</strong>{" "}
        <span className="comment__meta">
          {authorRole} · {date}
        </span>
        <p>{text}</p>
      </div>
    </div>
  );
}

Comment.propTypes = {
  authorName: PropTypes.string.isRequired,
  authorRole: PropTypes.string,
  avatar: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
};

export default Comment;
