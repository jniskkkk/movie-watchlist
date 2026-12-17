import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import "./App.css";

const MOVIES = [
  { id: 1, title: "Inception", year: 2010, category: "Sci-Fi" },
  { id: 2, title: "Interstellar", year: 2014, category: "Sci-Fi" },
  { id: 3, title: "The Dark Knight", year: 2008, category: "Action" },
  { id: 4, title: "Parasite", year: 2019, category: "Thriller" },
  { id: 5, title: "Spirited Away", year: 2001, category: "Animation" },
  { id: 6, title: "3 Idiots", year: 2009, category: "Comedy" },
  { id: 7, title: "Avatar", year: 2009, category: "Sci-Fi" },
  { id: 8, title: "Mad Max: Fury Road", year: 2015, category: "Action" },
  { id: 9, title: "Gladiator", year: 2000, category: "Action" },
  { id: 10, title: "Get Out", year: 2017, category: "Thriller" },
  { id: 11, title: "Se7en", year: 1995, category: "Thriller" },
  { id: 12, title: "Coco", year: 2017, category: "Animation" },
  { id: 13, title: "Up", year: 2009, category: "Animation" },
   { id: 14, title: "Ronaldo", year: 2015, category: "Documentary", image: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSlP_VM1gmcb2kElrE3k2Nou6jn4r8aKBYLGpK2QNOhP5aL8m6K" },
];

function MovieGrid({ movies, saved, toggle }) {
  if (movies.length === 0) return <p>No movies here.</p>;

  return (
    <div className="movie-grid">
      {movies.map((m) => (
        <div key={m.id}>
          <img
            src={m.image || `https://picsum.photos/seed/movie${m.id}/300/450`}
            alt={m.title}
          />
          <h3>{m.title}</h3>
          <p>{m.year}</p>
          <button onClick={() => toggle(m.id)}>
            {saved.includes(m.id) ? "Remove" : "Add to watchlist"}
          </button>
        </div>
      ))}
    </div>
  );
}

function Rails({ saved, toggle }) {
  const categories = [...new Set(MOVIES.map((m) => m.category))];

  return categories.map((c) => (
    <section className="rail" key={c}>
      <h2>{c}</h2>
      <MovieGrid
        movies={MOVIES.filter((m) => m.category === c)}
        saved={saved}
        toggle={toggle}
      />
    </section>
  ));
}

function Categories({ saved, toggle }) {
  const [selected, setSelected] = useState("All");
  const categories = ["All", ...new Set(MOVIES.map((m) => m.category))];
  const movies =
    selected === "All" ? MOVIES : MOVIES.filter((m) => m.category === selected);

  return (
    <>
      <p>
        {categories.map((c) => (
          <button
            key={c}
            className={c === selected ? "selected" : ""}
            onClick={() => setSelected(c)}
          >
            {c}
          </button>
        ))}
      </p>
      <MovieGrid movies={movies} saved={saved} toggle={toggle} />
    </>
  );
}

function App() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [saved, setSaved] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("watchlist")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(saved));
  }, [saved]);

  const toggle = (id) =>
    setSaved(saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id]);

  const results = MOVIES.filter((m) =>
    m.title.toLowerCase().includes(query.toLowerCase())
  );
  const watchlist = MOVIES.filter((m) => saved.includes(m.id));

  return (
    <BrowserRouter>
      <main>
        <h1>Movie Watchlist</h1>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {menuOpen && (
          <nav className="menu" onClick={() => setMenuOpen(false)}>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/categories">Categories</NavLink>
            <NavLink to="/watchlist">My Watchlist ({saved.length})</NavLink>
          </nav>
        )}

        <Routes>
          <Route
            path="/"
            element={
              <>
                <p>
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search movies"
                  />
                </p>
                {query ? (
                  <MovieGrid movies={results} saved={saved} toggle={toggle} />
                ) : (
                  <Rails saved={saved} toggle={toggle} />
                )}
              </>
            }
          />
          <Route
            path="/categories"
            element={<Categories saved={saved} toggle={toggle} />}
          />
          <Route
            path="/watchlist"
            element={<MovieGrid movies={watchlist} saved={saved} toggle={toggle} />}
          />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;