import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/api';

function BookDetail() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchBook() {
      try {
        setLoading(true);
        setError('');

        const response = await api.get(`/books/${id}`);

        // Support either a direct book object or a wrapped response
        setBook(response.data.data || response.data);
      } catch (err) {
        setError('Failed to load book details. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchBook();
  }, [id]);

  if (loading) return <p className="p-6">Loading book details...</p>;

  if (error) return <p className="p-6 text-red-600">{error}</p>;

  if (!book) return <p className="p-6">Book not found.</p>;

  return (
    <main className="mx-auto max-w-3xl p-6">
      <Link to="/" className="mb-6 inline-block text-blue-600 hover:underline">
        ← Back to Books
      </Link>

      <div className="rounded-lg border p-6 shadow-sm">
        <h1 className="mb-4 text-3xl font-bold">{book.title}</h1>

        <div className="space-y-3">
          <p><strong>Author:</strong> {book.author}</p>
          <p><strong>ISBN:</strong> {book.isbn}</p>
          <p><strong>Published Year:</strong> {book.publishedYear}</p>
          <p><strong>Total Copies:</strong> {book.totalCopies}</p>
          <p><strong>Available Copies:</strong> {book.availableCopies}</p>
        </div>
      </div>
    </main>
  );
}

export default BookDetail;