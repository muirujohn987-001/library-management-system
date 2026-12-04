import { useEffect, useState } from 'react';

function SearchBar({ onSearch }) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearch(value.trim());
    }, 400);

    return () => clearTimeout(timeout);
  }, [value, onSearch]);

  return (
    <input
      type="text"
      placeholder="Search books by title or author..."
      value={value}
      onChange={(event) => setValue(event.target.value)}
      className="w-full rounded-lg border p-3 outline-none focus:ring-2 focus:ring-blue-500"
    />
  );
}

export default SearchBar;