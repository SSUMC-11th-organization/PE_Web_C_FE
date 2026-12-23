"use client";
import { getTmdbPosterUrl } from "../../utils/movies/tmdb-image";
import type { MovieCardData } from "../../types/movie";
import { useEffect, useState } from "react";
import MovieGrid from "../../components/movie-grid";
import { getMovies } from "../../api/movies/get-movies";

export function MovieListPage() {
  const [movies, setMovies] = useState<MovieCardData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadMovies() {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const response = await getMovies({ page: 1 });

        if (!ignore) {
          setMovies(response.results.map(movie => ({ id: movie.id, title: movie.title, originalTitle: movie.original_title, releaseDate: movie.release_date, posterPath: getTmdbPosterUrl(movie.poster_path), isBookmarked: false })));
        }
      } catch {
        if (!ignore) {
          setErrorMessage("영화 목록을 불러오지 못했어요.");
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    loadMovies();

    return () => {
      ignore = true;
    };
  }, []);

  function handleToggleBookmark(movieId: number) {
    setMovies((currentMovies) =>
      currentMovies.map((movie) =>
        movie.id === movieId
          ? { ...movie, isBookmarked: !movie.isBookmarked }
          : movie,
      ),
    );
  }

  return (
    <>
      <main className="mx-auto min-h-[720px] max-w-7xl px-6 py-9">
        <h1 className="mb-6 text-3xl font-extrabold text-gray-900">
          지금 인기 있는 영화
        </h1>

        {isLoading ? (
          <p>영화 목록을 불러오는 중이에요.</p>
        ) : errorMessage ? (
          <p>{errorMessage}</p>
        ) : (
          <MovieGrid
            movies={movies}
            onToggleBookmark={handleToggleBookmark}
          />
        )}
      </main>
    </>
  );
}
