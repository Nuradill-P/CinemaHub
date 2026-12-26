import PropTypes from "prop-types";
import { useState } from "react";

export default function Poster({ url, title }) {
  const [brokenUrl, setBrokenUrl] = useState(null);

  if (!url || brokenUrl === url) {
    return <div className="movie-card__poster poster-fallback">Постер недоступен</div>;
  }

  return (
    <img
      className="movie-card__poster"
      src={url}
      alt={`Постер фильма «${title}»`}
      loading="lazy"
      onError={() => setBrokenUrl(url)}
    />
  );
}

Poster.propTypes = {
  url: PropTypes.string,
  title: PropTypes.string.isRequired,
};
