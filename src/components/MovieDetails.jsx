import { Link, useParams } from "react-router-dom";

const MovieDetails = ({ movies }) => {
  const { movieId } = useParams();
  const movie = movies.find((item) => item.id === movieId);

  if (!movie) {
    return (
      <section className="movie-details">
        <Link className="back-link" to="/">
          ← Back to watchlist
        </Link>
        <p className="empty-state">We could not find that movie.</p>
      </section>
    );
  }

  return (
    <section className="movie-details">
      <Link className="back-link" to="/">
        ← Back to watchlist
      </Link>

      <div className="details-grid">
        <div className="details-info">
          <img
            src={movie.posterURL}
            alt={movie.title}
            className="details-poster"
          />
          <div>
            <h2>{movie.title}</h2>
            <p className="details-rating">⭐ {movie.rating.toFixed(1)} / 5</p>
            <p>{movie.description}</p>
          </div>
        </div>

        <div className="details-trailer" aria-label={`${movie.title} trailer`}>
          <iframe
            src={movie.trailerURL}
            title={`${movie.title} trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default MovieDetails;
