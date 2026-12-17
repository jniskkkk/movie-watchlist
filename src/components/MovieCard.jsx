import { useWatchlist } from "../context/WatchlistContext";

function MovieCard({ movie }) {
  const { watchlist, addMovie, removeMovie, toggleWatched } = useWatchlist();
  const saved = watchlist.find((m) => m.id === movie.id);

  return (
    <div className="movie-card">
      {movie.poster_path && (
        <img
          src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`}
          alt={movie.title}
        />
      )}
      <h3>{movie.title}</h3>
      <p>⭐ {movie.vote_average.toFixed(1)}</p>

      {saved ? (
        <>
          <button onClick={() => toggleWatched(movie.id)}>
            {saved.watched ? "✅ Watched" : "🕒 To watch"}
          </button>
          <button onClick={() => removeMovie(movie.id)}>Remove</button>
        </>
      ) : (
        <button onClick={() => addMovie(movie)}>+ Watchlist</button>
      )}
    </div>
  );
}

export default MovieCard;
