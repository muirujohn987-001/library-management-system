import { Routes, Route } from 'react-router-dom';
import { ReadingListProvider } from './context/ReadingListProvider';

import HomePage from './pages/HomePage';
import BookDetail from './pages/BookDetail';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProtectedRoute from './components/ProtectedRoute';
import SpaceBookingPage from './pages/SpaceBookingPage';
import Navbar from './components/Navbar';

function App() {
  return (
    <ReadingListProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/books/:id" element={<BookDetail />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
         path="/book-space"
         element={
         <ProtectedRoute>
         <SpaceBookingPage />
         </ProtectedRoute>
        }
        />
      </Routes>
    </ReadingListProvider>
  );
}

export default App;