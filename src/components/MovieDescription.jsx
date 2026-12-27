import PropTypes from "prop-types";

export default function MovieDescription({ description, lang }) {
  if (description) return <p lang={lang}>{description}</p>;
  return <p>Описание недоступно.</p>;
}

MovieDescription.propTypes = {
  description: PropTypes.string,
  lang: PropTypes.string,
};
