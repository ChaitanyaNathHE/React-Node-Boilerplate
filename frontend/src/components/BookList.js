import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {

    /*
      
        Fetch Data: Inside the useEffect block, make a GET request to the backend API (api.get("/")) and fetch the list of books.
        UpdateState: On a successful response, update the books state to store the retrieved book data.
  
    
    */
  });

  const handleDelete = async (id) => {

    /*
    
        Delete a specific book based on its unique ID. It should removes the book from both the backend database and the frontend state.
    */
    
  };

  const handleDeleteAll = async () => {

    /*
    
       Delete of all books from the backend and clears the book list in the frontend. 
       Ensures that both the database and the frontend state are updated to reflect the changes.
    
    */   
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <Link to="/add" className="btn btn-primary">Add New Book</Link>
        <button className="btn btn-danger" onClick={handleDeleteAll}>
          Delete All Books
        </button>
      </div>
      {error && <div className="alert alert-danger">{error}</div>}
      <ul className="list-group">
        {books.map((book) => (
          <li key={book._id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>{book.title}</strong> by {book.author}
            </div>
            <div>
              <Link to={`/details/${book._id}`} className="btn btn-info btn-sm me-2">View</Link>
              <Link to={`/edit/${book._id}`} className="btn btn-warning btn-sm me-2">Edit</Link>
              <button className="btn btn-danger btn-sm" onClick={() => handleDelete(book._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
      
        <div className="text-center mt-4 text-muted">
     {/* Conditionally display a message ("No books found.") if the list of books is empty in this div element */}
     </div>

    </div>
  );
};

export default BookList;