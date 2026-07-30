const express = require('express');
const { getAllBooks, getBookById, createBook, updateBook, deleteBook, deleteAllBooks } = require('./bookController');
const router = express.Router();

router.get('/', getAllBooks); // Fetch all books
router.get('/:id', getBookById); // Fetch a book by ID
router.post('/', createBook); // Add a new book
router.put('/:id', updateBook); // Update a book by ID
router.delete('/:id', deleteBook); // Delete a book by ID
router.delete('/', deleteAllBooks); // Delete all books

module.exports = router;
