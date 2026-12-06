import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function Navbar() {
  const { readingList } = useReadingList();

  return (
    <nav className="bg-gray-900 p-4 text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">

        <Link to="/" className="text-xl font-bold">
          Library LMS
        </Link>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          <Link to="/" className="hover:text-blue-300">
            Home
          </Link>

          <Link to="/book-space" className="hover:text-blue-300">
            Book Space
          </Link>

          <Link to="/login" className="hover:text-blue-300">
            Login
          </Link>

          <Link to="/register" className="hover:text-blue-300">
            Register
          </Link>

          <span className="rounded bg-blue-600 px-3 py-2">
            Reading List: {readingList.length}
          </span>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;