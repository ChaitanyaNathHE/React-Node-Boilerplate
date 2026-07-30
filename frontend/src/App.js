import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import BookList from './components/BookList';
import AddBook from './components/AddBook';
import EditBook from './components/EditBook';
import BookDetails from './components/BookDetails';

const App = () => {
  return (
    <Router basename={`/${process.env.REACT_APP_HASH}/`}>
      <div className="container mt-5">
        <h1 className="text-center mb-4">Book Management System</h1>
        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/add" element={<AddBook />} />
          <Route path="/edit/:id" element={<EditBook />} />
          <Route path="/details/:id" element={<BookDetails />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
