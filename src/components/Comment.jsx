import PropTypes from "prop-types";

/**
 * Отзыв зрителя на фильм.
 * Props: authorName, authorRole, avatar, text, date
 */
function Comment({ authorName, authorRole, avatar, text, date }) {
  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "14px" }}>
      <img src={avatar} alt={authorName} width={40} height={40} style={{ borderRadius: "50%" }} />
      <div>
        <strong>{authorName}</strong>{" "}
        <span style={{ fontSize: 12, color: "#999" }}>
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
