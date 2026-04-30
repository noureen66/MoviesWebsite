import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const MoviesContext = createContext();

function MoviesProvider({ children }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001/movies")
      .then((res) => setMovies(res.data));
  }, []);

const addMovie = async (movie) => {
  const res = await axios.post("http://localhost:3001/movies", {
    ...movie,
    rating: Number(movie.rate),
  });

  setMovies((prev) => [...prev, res.data]);
};

  const deleteMovie = async (id) => {
    await axios.delete(`http://localhost:3001/movies/${id}`);

    setMovies((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <MoviesContext.Provider value={{ movies, addMovie, deleteMovie }}>
      {children}
    </MoviesContext.Provider>
  );
}

export default MoviesProvider;
