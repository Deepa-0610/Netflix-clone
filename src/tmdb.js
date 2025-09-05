import { MovieDb } from "moviedb-promise";

export const tmdb = new MovieDb(import.meta.env.VITE_TMDB_KEY);
