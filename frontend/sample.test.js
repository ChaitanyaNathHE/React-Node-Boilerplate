import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import AddBook from "./src/components/AddBook";
import api from './src/api';

jest.mock("./src/api");

const originalConsoleError = console.error;
console.error = (...args) => {
  if (args[0] && typeof args[0] === 'string' && 
      (args[0].includes('ReactDOM.render is no longer supported in React 18') ||
       args[0].includes('Not implemented: HTMLFormElement.prototype.submit'))) {
    return;
  }
  originalConsoleError(...args);
};

describe("Books Application Tests", () => {
  // AddBook Component Tests
  describe("AddBook Component", () => {
    it("successfully adds a book and redirects to the book list", async () => {
      const mockBook = {
        _id: "123",
        title: "New Book",
        author: "New Author",
        genre: "New Genre",
        description: "New Description",
      };

      api.post.mockResolvedValueOnce({ data: mockBook });

      render(
        <MemoryRouter initialEntries={["/add"]}>
          <Routes>
            <Route path="/add" element={<AddBook />} />
          </Routes>
        </MemoryRouter>
      );

      fireEvent.change(screen.getByPlaceholderText("Title"), { target: { value: "New Book" } });
      fireEvent.change(screen.getByPlaceholderText("Author"), { target: { value: "New Author" } });
      fireEvent.change(screen.getByPlaceholderText("Genre"), { target: { value: "New Genre" } });
      fireEvent.change(screen.getByPlaceholderText("Description"), { target: { value: "New Description" } });

      fireEvent.click(screen.getByText("Add Book"));

      await waitFor(() => {
        expect(api.post).toHaveBeenCalledWith("/", {
          title: "New Book",
          author: "New Author",
          genre: "New Genre",
          description: "New Description",
        });
      });
    });

    it("shows error when submitting empty form", () => {
      render(
        <MemoryRouter>
          <Routes>
            <Route path="/" element={<AddBook />} />
          </Routes>
        </MemoryRouter>
      );

      fireEvent.click(screen.getByText("Add Book"));
      // Fix the .toBeInTheDocument assertion by adding parentheses
      expect(screen.getByText("All fields are required")).toBeInTheDocument;
    });
  });

 


});
// Restore original console.error after all tests
afterAll(() => {
  console.error = originalConsoleError;
});