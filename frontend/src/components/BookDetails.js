import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';

const BookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);


 useEffect(() => {

    /*
    
        Write an asynchronous function to retrieve the book data using the id obtained from the URL parameters.
        Use the get method to send a GET request to the backend API endpoint (/${id}).
    
    
    */
   
  });

//   Display a "Loading book details..." message if book is null or undefined, ensuring the main content doesn't render until the book data is available.

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow-sm text-center">
        <h2 className="mb-3">{book.title}</h2>
        <p><strong>Author:</strong> {book.author}</p>
        <p><strong>Genre:</strong> {book.genre}</p>
        <p><strong>Description:</strong> {book.description}</p>
        <Link className="btn btn-primary mt-3">Back to List</Link>
         {/* When clicking on this button, users should navigate back to the book list page */}
      </div>
    </div>
  );
};

export default BookDetails;