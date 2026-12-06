import {
  createContext,
  useContext,
  useEffect,
  useReducer,
} from 'react';

// Create a context
const ReadingListContext = createContext(null);

// Restore previously saved books
function getInitialState() {
  try {
    const savedList = localStorage.getItem('readingList');

    return savedList ? JSON.parse(savedList) : [];
  } catch (error) {
    console.error('Failed to restore reading list:', error);
    return [];
  }
}

// Reducer handles all reading-list actions
function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK': {
      const alreadyExists = state.some(
        (book) => book.id === action.payload.id
      );

      if (alreadyExists) {
        return state;
      }

      return [...state, action.payload];
    }

    case 'REMOVE_BOOK':
      return state.filter(
        (book) => book.id !== action.payload
      );

    case 'CLEAR_LIST':
      return [];

    default:
      return state;
  }
}

// Provider makes the reading list available to components
export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    undefined,
    getInitialState
  );

  // Persist changes to localStorage
  useEffect(() => {
    localStorage.setItem(
      'readingList',
      JSON.stringify(readingList)
    );
  }, [readingList]);

  const addBook = (book) => {
    dispatch({
      type: 'ADD_BOOK',
      payload: book,
    });
  };

  const removeBook = (bookId) => {
    dispatch({
      type: 'REMOVE_BOOK',
      payload: bookId,
    });
  };

  const clearList = () => {
    dispatch({
      type: 'CLEAR_LIST',
    });
  };

  return (
    <ReadingListContext.Provider
      value={{
        readingList,
        addBook,
        removeBook,
        clearList,
      }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

// Custom hook for consuming the context
export function useReadingList() {
  const context = useContext(ReadingListContext);

  if (!context) {
    throw new Error(
      'useReadingList must be used inside ReadingListProvider'
    );
  }

  return context;
}