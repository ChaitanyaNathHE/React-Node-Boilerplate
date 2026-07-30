import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const AddBook = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {

    /*

        Validates the input fields and set the error 'All fields are required' if any of the input fields are empty
        Sends a POST request to the backend to save the new book.
        Clears the form fields upon successful submission.
        Redirects the user to the book list view after adding the book.

    
    */

  };

  return (
    <div className="container mt-5">
      <form className="card p-4 shadow-sm" onSubmit={handleSubmit}>
        <h2 className="text-center mb-4">Add New Book</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <textarea
            className="form-control"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-success w-100 mb-2">
          Add Book
        </button>
        <button
          type="button"
          className="btn btn-primary w-100"
         
        >
        {/*  Clicking this button should redirects the user to the list of books without refreshing the page. */}

          View List
        </button>
      </form>
    </div>
  );
};


export default AddBook;