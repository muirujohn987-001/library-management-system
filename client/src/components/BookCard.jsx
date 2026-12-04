import { Link } from 'react-router-dom';

function BookCard({ book }) {
  return (
    <div className="rounded-lg border p-4 shadow-sm">
      <h2 className="text-xl font-bold">{book.title}</h2>

      <p className="text-gray-600">
        Author: {book.author}
      </p>

      <p className="mt-2 text-sm">
        Available copies: {book.availableCopies}
      </p>

      <Link
        to={`/books/${book.id}`}
        className="mt-4 inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        View Details
      </Link>
    </div>
  );
}

export default BookCard;