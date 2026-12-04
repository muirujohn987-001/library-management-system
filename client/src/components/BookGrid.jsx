import { useEffect, useState } from 'react';
import api from '../api/api';
import BookCard from './BookCard';

function BookGrid({ search, genreId }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchBooks() {
      try {
        setLoading(true);
        setError('');

        const response = await api.get('/books', {
          params: {
            search: search || undefined,
            genreId: genreId || undefined,
          },
        });

        setBooks(response.data.data);
      } catch (err) {
        setError('Failed to load books. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, [search, genreId]);

  if (loading) {
    return <p>Loading books...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  if (books.length === 0) {
    return <p>No books found.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookGrid;