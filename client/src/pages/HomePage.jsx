import { useCallback, useEffect, useState } from 'react';
import api from '../api/api';
import BookGrid from '../components/BookGrid';
import SearchBar from '../components/SearchBar';

function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [genres, setGenres] = useState([]);

  // Fetch available genres from the backend
  useEffect(() => {
    async function fetchGenres() {
      try {
        const response = await api.get('/genres');

        setGenres(
          Array.isArray(response.data)
            ? response.data
            : response.data.data || []
        );
      } catch (error) {
        console.error('Failed to load genres:', error);
      }
    }

    fetchGenres();
  }, []);

  // Update search state
  const handleSearch = useCallback((value) => {
    setSearch(value);
  }, []);

  return (
    <main className="mx-auto max-w-7xl p-6">
      <h1 className="mb-6 text-3xl font-bold">
        Library Management System
      </h1>

      <div className="mb-6">
        <SearchBar onSearch={handleSearch} />
      </div>

      <div className="mb-8">
        <label htmlFor="genre" className="mb-2 block font-medium">
          Filter by genre
        </label>

        <select
          id="genre"
          value={genreId}
          onChange={(event) => setGenreId(event.target.value)}
          className="w-full rounded-lg border p-3 sm:w-64"
        >
          <option value="">All Genres</option>

          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>
      </div>

      <BookGrid search={search} genreId={genreId} />
    </main>
  );
}

export default HomePage;