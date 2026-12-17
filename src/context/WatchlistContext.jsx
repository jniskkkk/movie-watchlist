import { createContext, useContext, useEffect, useState } from "react";

const WatchlistContext = createContext();

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(
    () => JSON.parse(localStorage.getItem("watchlist")) || []
  );

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  const addMovie = (movie) =>
    setWatchlist((list) => [...list, { ...movie, watched: false }]);

  const removeMovie = (id) =>
    setWatchlist((list) => list.filter((m) => m.id !== id));

  const toggleWatched = (id) =>
    setWatchlist((list) =>
      list.map((m) => (m.id === id ? { ...m, watched: !m.watched } : m))
    );

  return (
    <WatchlistContext.Provider
      value={{ watchlist, addMovie, removeMovie, toggleWatched }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

export const useWatchlist = () => useContext(WatchlistContext);
