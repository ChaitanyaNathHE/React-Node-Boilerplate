const path = require("path");
const fs = require("fs");
const createError = require("http-errors");
const Book = require('./Book'); 

// Get all books
// This function should retrieve all books from the database.
// Returns a list of books with a 200 status code.
// If an error occurs, it responds with a 500 status code and an error message.
exports.getAllBooks = async (req, res) => {};
  
  // Get a single book by ID
  // This function retrieves a book from the database using its ID.
  // If the book is found, it returns the book with a 200 status code.
  // If the book is not found, it responds with a 404 status code and an error message 'Book not found'
  // If an error occurs, it responds with a 500 status code and an error message.
exports.getBookById = async (req, res) => {};

  
  // Add a new book
  // This function creates a new book in the database with the provided details.
  // Returns the created book with a 201 status code.
  // If there is an error, it responds with a 400 status code and an error message 'Error adding book'
exports.createBook = async (req, res) => {};

  
  // Update a book by ID
  // This function updates an existing book in the database using its ID.
  // If the book is updated successfully, it returns the updated book with a 200 status code.
  // If the book is not found, it responds with a 404 status code and an error message 'Book not found'
  // If there is an error, it responds with a 400 status code and an error message 'Error updating book'
 exports.updateBook = async (req, res) => {};

  
  // Delete a book by ID
  // This function deletes a book from the database using its ID.
  // If the book is deleted successfully, it returns a success message with a 200 status code & message: 'Book deleted'
  // If the book is not found, it responds with a 404 status code and an error message 'Book not found'
  // If there is an error, it responds with a 500 status code and an error message.
  exports.deleteBook = async (req, res) => {};
  
  // Delete all books
  // This function deletes all books from the database.
  // Returns a success message with a 200 status code if the operation succeeds with message 'All books have been deleted'
  // If there is an error, it responds with a 500 status code and an error message.
  exports.deleteAllBooks = async (req, res) => {};
  