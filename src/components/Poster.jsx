import PropTypes from "prop-types";
import { useState } from "react";

export default function Poster({ url, title, backdrop = false }) {
  const [brokenUrl, setBrokenUrl] = useState(null);

  if (!url || brokenUrl === url) {
    if (backdrop) return null;
    return <div className="movie-card__poster poster-fallback">Постер недоступен</div>;
  }

  return (
    <img
      className={backdrop ? "movie-details__backdrop" : "movie-card__poster"}
      src={url}
      alt={backdrop ? "" : `Постер фильма «${title}»`}
      loading="lazy"
      onError={() => setBrokenUrl(url)}
    />
  );
}

Poster.propTypes = {
  url: PropTypes.string,
  title: PropTypes.string.isRequired,
  backdrop: PropTypes.bool,
};
