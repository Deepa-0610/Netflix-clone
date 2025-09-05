import React, { useEffect, useState, useRef } from "react";
import YouTube from "react-youtube";

const MoviesRow = ({ title, fetchUrl }) => {
  const [movies, setMovies] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const base_url = "https://image.tmdb.org/t/p/original/";
  const rowRef = useRef(null);

  const API_KEY = "e54df3b09c9c7e59158b9c3ef5b86a5c"; // <-- replace with your TMDb key

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(fetchUrl);
        const data = await response.json();
        setMovies(data.results || []);
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };
    fetchData();
  }, [fetchUrl]);

  const handleClick = async (movie) => {
    setSelectedMovie(movie);
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=${API_KEY}&language=en-US`
      );
      const data = await res.json();
      const trailerVideo = data.results.find((vid) => vid.type === "Trailer" && vid.site === "YouTube");
      setTrailer(trailerVideo ? trailerVideo.key : null);
    } catch (err) {
      console.error("Error fetching trailer:", err);
    }
  };

  const scrollLeft = () => {
    rowRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    rowRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="mb-6">
      <h2 className="text-white text-lg font-bold mb-2">{title}</h2>
      <div className="relative">
        <button
          onClick={scrollLeft}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full z-10 hover:bg-opacity-80"
          aria-label="Scroll Left"
        >
          &#8249;
        </button>

        <div
          ref={rowRef}
          className="flex overflow-x-auto scrollbar-hide space-x-2 scroll-smooth px-10"
        >
          {movies.map((movie) => (
            <img
              key={movie.id}
              src={`${base_url}${movie.poster_path}`}
              alt={movie.title || movie.name}
              className="w-40 rounded-md flex-shrink-0 transition-transform duration-200 hover:scale-105 cursor-pointer"
              onClick={() => handleClick(movie)}
            />
          ))}
        </div>

        <button
          onClick={scrollRight}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full z-10 hover:bg-opacity-80"
          aria-label="Scroll Right"
        >
          &#8250;
        </button>
      </div>

      {/* Trailer Player */}
      {selectedMovie && trailer && (
        <div className="mt-4 bg-black p-4 rounded-lg text-white">
          <YouTube videoId={trailer} opts={{ width: "100%", height: "390", playerVars: { autoplay: 1 } }} />
          <h3 className="text-xl font-bold mt-2">{selectedMovie.title || selectedMovie.name}</h3>
          <p className="text-sm text-gray-300">{selectedMovie.overview}</p>
          <p className="mt-1">⭐ {selectedMovie.vote_average} / 10</p>
        </div>
      )}
    </div>
  );
};

export default MoviesRow;
