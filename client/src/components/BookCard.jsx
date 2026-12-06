import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function BookCard({ book }) {
  const { addBook, removeBook, readingList } = useReadingList();

  const isInReadingList = readingList.some(
    (item) => item.id === book.id
  );

  function handleReadingList() {
    if (isInReadingList) {
      removeBook(book.id);
    } else {
      addBook(book);
    }
  }

  return (
    <div className="rounded-lg border p-4 shadow-sm">
      <h2 className="text-xl font-bold">{book.title}</h2>

      <p className="text-gray-600">
        Author: {book.author}
      </p>

      <p className="mt-2 text-sm">
        Available copies: {book.availableCopies}
      </p>

      <button
        onClick={handleReadingList}
        className="mt-4 mr-2 rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
      >
        {isInReadingList ? 'Remove from List' : 'Add to Reading List'}
      </button>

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