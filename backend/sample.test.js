const request = require("supertest");
const createServer = require("./src/server"); 
const Book = require("./src/Book"); 
const connectDb = require("./src/db"); 
const mongoose = require("mongoose");

let app;
let bookId; 

beforeAll(async () => {
    app = createServer(); 
    process.env.NODE_ENV = "test";
    await connectDb(); 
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
        bookId = response.body._id;
    });


});

afterAll(() => {
    mongoose.connection.close();
});
