const request = require("supertest");
const createServer = require("./src/server"); // Import server creation function
const Book = require("./src/Book"); // Import the Book model
const connectDb = require("./src/db"); // Import the database connection function
const mongoose = require("mongoose");

let app;
let bookId; // Variable to store the ID of the created book

// Set up the server and database connection before running tests
beforeAll(async () => {
    app = createServer(); // Initialize the Express app
    process.env.NODE_ENV = "test"; // Set environment to test
    await connectDb(); // Connect to the test database
});

describe("Book Management Tests", () => {

    // Test for creating a book
    it("Create Book", async () => {
        const bookData = {
            title: "Test Book",
            author: "Test Author",
            genre: "Test Genre",
            description: "Test Description"
        };

        const response = await request(app)
            .post("/books")
            .send(bookData)
            .expect(201);

        expect(response.body.title).toBe("Test Book");
        bookId = response.body._id; // Store book ID for future tests
    });

    // Test for retrieving all books
    it("Get All Books", async () => {
        const response = await request(app)
            .get("/books")
            .expect(200);

        expect(response.body.length).toBeGreaterThan(0);
    });

    // Test for retrieving a single book by ID
    it("Get Book by ID", async () => {
        const response = await request(app)
            .get(`/books/${bookId}`)
            .expect(200);

        expect(response.body._id).toBe(bookId);
        expect(response.body.title).toBe("Test Book");
    });

    it("Get Book by ID - Non-existent ID", async () => {
        const nonExistentId = "64b5c66b7fcf4315a7b91837"; // Valid MongoDB ObjectId format but does not exist in the database
    
        const response = await request(app)
            .get(`/books/${nonExistentId}`)
            .expect(404); // Expect a 404 status code
    
        expect(response.body.message).toBe("Book not found"); // Verify the error message
    });    

    // Test for updating an existing book
    it("Update Book", async () => {
        const updatedBookData = {
            title: "Updated Test Book",
            author: "Updated Author",
            genre: "Updated Genre",
            description: "Updated Description"
        };

        const response = await request(app)
            .put(`/books/${bookId}`)
            .send(updatedBookData)
            .expect(200);

        expect(response.body.title).toBe("Updated Test Book");
        expect(response.body.author).toBe("Updated Author");
    });

    it("Update Book - Non-existent ID", async () => {
        const nonExistentId = "64b5c66b7fcf4315a7b91837"; // Use a valid MongoDB ObjectId format but one that doesn't exist
        const updatedBookData = {
            title: "Non-existent Book",
            author: "Author Not Found",
            genre: "Genre Not Found",
            description: "This book does not exist",
        };
    
        const response = await request(app)
            .put(`/books/${nonExistentId}`)
            .send(updatedBookData)
            .expect(404);
    
        expect(response.body.message).toBe("Book not found");
    });
    

    // Test for deleting a single book
    it("Delete Book", async () => {
        await request(app)
            .delete(`/books/${bookId}`)
            .expect(200);

        const deletedBook = await Book.findById(bookId);
        expect(deletedBook).toBeNull();
    });

    it("Delete Book - Non-existent ID", async () => {
        const nonExistentId = "64b5c66b7fcf4315a7b91837"; // Valid MongoDB ObjectId format but does not exist in the database
    
        const response = await request(app)
            .delete(`/books/${nonExistentId}`)
            .expect(404);
    
        expect(response.body.message).toBe("Book not found");
    });
    

    // Test for deleting all books
    it("Delete All Books", async () => {
        await request(app)
            .delete("/books")
            .expect(200);

        const books = await Book.find();
        expect(books.length).toBe(0);
    });

});

// Close the database connection after all tests
afterAll(() => {
    mongoose.connection.close();
});
