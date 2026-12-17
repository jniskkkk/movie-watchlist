mkdir -p src/components
cat > src/components/MovieCard.jsx << 'EOF'
function MovieCard({ movie }) {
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
    </div>
  );
}

export default MovieCard;
EOF
ls src/componentsß