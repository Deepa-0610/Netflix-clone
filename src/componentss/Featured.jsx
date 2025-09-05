import { useEffect, useState } from "react";
import { tmdb } from "../tmdb"; 

export default function Featured() {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchFeatured = async () => {
      const res = await tmdb.trending({ media_type: "movie", time_window: "week" });
      const randomMovie = res.results[Math.floor(Math.random() * res.results.length)];
      setMovie(randomMovie);
    };
    fetchFeatured();
  }, []);

  if (!movie) return null;

  return (
    <header
      className="featured"
      style={{
        backgroundSize: "cover",
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        backgroundPosition: "center center",
        color: "white",
        height: "60vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "2rem",
        marginTop:"70px",
        paddingBottom:"70px"
      }}>
      <h1 style={{ fontSize: "3rem", fontWeight: "bold" }}>{movie.title}</h1>
      <p style={{ maxWidth: "40%", marginTop: "1rem" }}>{movie.overview}</p>
      <div style={{ marginTop: "1rem" }}>
        <button style={{ padding: "0.5rem 1rem ", marginRight: "1rem" }}>Play</button>
        <button style={{ padding: "0.5rem 1rem" }}>More Info</button>
      </div>
    </header>
  );
}
