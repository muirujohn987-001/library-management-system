import { useContext } from 'react';
import ReadingListContext from './ReadingListContext';

// Custom hook for consuming the reading-list context
export function useReadingList() {
  const context = useContext(ReadingListContext);

  if (!context) {
    throw new Error(
      'useReadingList must be used inside ReadingListProvider'
    );
  }

  return context;
}
