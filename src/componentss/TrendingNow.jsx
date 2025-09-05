
import { useEffect, useState } from "react";
import {  tmdb } from "../tmdb";

export default function TrendingNow() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const res = await tmdb.trending({
          media_type: "movie",
          time_window: "week",
        });
        setMovies(res.results || []);
      } catch (err) {
        console.error("Error fetching trending movies:", err);
      }
    };

    fetchTrending();
  }, []);

  return (
    <section className="px-6 mt-8">
      <h2 className="text-white text-2xl font-bold mb-4">Trending Now</h2>
      <div className="flex gap-4 overflow-x-scroll scrollbar-hide">
        {movies.map((movie) => (
          <img
            key={movie.id}
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-40 rounded-lg transition-transform hover:scale-110 duration-200"
          />
        ))}
      </div>
    </section>
  );
}
