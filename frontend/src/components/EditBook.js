import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {

    /*
     
      Send a GET request to the backend API using the book's ID to fetch its details.
      The id is dynamically included in the API endpoint (e.g., /books/123).

      Extracts the book's details (title, author, genre, description) from the API response.
      Updates the component's state (setTitle, setAuthor, etc.) to populate the corresponding form fields.    
      Update the isLoading state to false after the data is successfully fetched.
      Prevents the form from rendering until the data is ready.
    */
  });

  const handleSubmit = async (e) => {

    /*
    
        Sends a PUT request to the backend API to update the book's details.
        The id dynamically specifies which book to update.
        The body of the request includes the updated book details (title, author, genre, description).
    
        Resets all form fields to empty strings after a successful update.
        Ensures the form is clean if the user navigates back to it.
        Navigates the user back to the book list page after the book has been successfully updated.
    
    */
    
  };
  
//   Display a "Loading book details..." message in para element if isLoading is true, ensuring the main content doesn't render until data fetching is complete.

  return (
    <div className="container mt-5">
      <form className="card p-4 shadow-sm" onSubmit={handleSubmit}>
        <h2 className="text-center mb-4">Edit Book</h2>
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <textarea
            className="form-control"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-success w-100 mb-2">
          Update Book
        </button>
        <button
          type="button"
          className="btn btn-primary w-100"
        >
        {/*  Clicking the button 'View List' should redirects the user to the list of books */}

          View List
        </button>
      </form>
    </div>
  );
};

export default EditBook;