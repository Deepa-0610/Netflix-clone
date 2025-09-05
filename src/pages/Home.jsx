
import MoviesRow from "../componentss/MoviesRow";

const API_KEY = "e54df3b09c9c7e59158b9c3ef5b86a5c";

export default function Home() {
  return (
    <div className="bg-black min-h-screen text-white px-6 py-8">
      {/* Popular Movies */}
      <MoviesRow
        title="Popular Movies"
        fetchUrl={`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=1`}
      />

      {/* Popular TV Shows */}
      <MoviesRow
        title="Popular TV Shows"
        fetchUrl={`https://api.themoviedb.org/3/tv/popular?api_key=${API_KEY}&language=en-US&page=1`}
      />

      {/* New Releases */}
      <MoviesRow
        title="New Releases"
        fetchUrl={`https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=en-US&page=1`}
      />

      {/* Trending Now */}
      <MoviesRow
        title="Trending Now"
        fetchUrl={`https://api.themoviedb.org/3/trending/all/week?api_key=${API_KEY}&language=en-US`}
      />

      {/* Top Rated Movies */}
      <MoviesRow
        title="Top Rated Movies"
        fetchUrl={`https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=1`}
      />

      {/* Action Movies */}
      <MoviesRow
        title="Action Movies"
        fetchUrl={`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=28&language=en-US&page=1`}
      />

      {/* Comedy Movies */}
      <MoviesRow
        title="Comedy Movies"
        fetchUrl={`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=35&language=en-US&page=1`}
      />

      {/* Horror Movies */}
      <MoviesRow
        title="Horror Movies"
        fetchUrl={`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=27&language=en-US&page=1`}
      />

      {/* Romance Movies */}
      <MoviesRow
        title="Romance Movies"
        fetchUrl={`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=10749&language=en-US&page=1`}
      />

      {/* Tamil Movies */}
      <MoviesRow
        title="Tamil Movies"
        fetchUrl={`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=ta&language=en-US&page=1`}
      />
    </div>
  );
}
