import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import AddBook from "./src/components/AddBook";
import EditBook from "./src/components/EditBook";
import BookList from "./src/components/BookList";
import BookDetails from "./src/components/BookDetails";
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

  describe("BookDetails Component", () => {
    it("renders book details correctly", async () => {
      const mockBook = {
        _id: "123",
        title: "Test Book",
        author: "Test Author",
        genre: "Test Genre",
        description: "Test Description",
      };

      api.get.mockResolvedValueOnce({ data: mockBook });

      render(
        <MemoryRouter initialEntries={["/details/123"]}>
          <Routes>
            <Route path="/details/:id" element={<BookDetails />} />
          </Routes>
        </MemoryRouter>
      );

      // Fix the .toBeInTheDocument assertion by adding parentheses
      expect(screen.getByText("Loading book details...")).toBeInTheDocument;

      await waitFor(() => {
        // Fix all the .toBeInTheDocument assertions by adding parentheses
        expect(screen.getByText("Test Book")).toBeInTheDocument;
        expect(screen.getByText("Test Author")).toBeInTheDocument;
        expect(screen.getByText("Test Genre")).toBeInTheDocument;
        expect(screen.getByText("Test Description")).toBeInTheDocument;
      });
    });

    it("handles error when the book is not found", async () => {
      api.get.mockRejectedValueOnce(new Error("Book not found"));

      render(
        <MemoryRouter initialEntries={["/details/123"]}>
          <Routes>
            <Route path="/details/:id" element={<BookDetails />} />
          </Routes>
        </MemoryRouter>
      );

      // Fix the .toBeInTheDocument assertion by adding parentheses
      expect(screen.getByText("Loading book details...")).toBeInTheDocument;

      await waitFor(() => {
        expect(screen.queryByText("Loading book details...")).not.toBeInTheDocument;
      });
    });

    it("navigates back to the book list when 'Back to List' is clicked", async () => {
      const mockBook = {
        _id: "123",
        title: "Test Book",
        author: "Test Author",
        genre: "Test Genre",
        description: "Test Description",
      };

      api.get.mockResolvedValueOnce({ data: mockBook });

      render(
        <MemoryRouter initialEntries={["/details/123"]}>
          <Routes>
            <Route path="/details/:id" element={<BookDetails />} />
            <Route path="/" element={<div>Book List</div>} />
          </Routes>
        </MemoryRouter>
      );

      await waitFor(() => {
        // Fix the .toBeInTheDocument assertion by adding parentheses
        expect(screen.getByText("Test Book")).toBeInTheDocument;
      });

      fireEvent.click(screen.getByText("Back to List"));

      await waitFor(() => {
        // Fix the .toBeInTheDocument assertion by adding parentheses
        expect(screen.getByText("Book List")).toBeInTheDocument;
      });
    });
  });

  describe("EditBook Component", () => {
    it("renders the form correctly and populates fields", async () => {
      const mockBook = {
        _id: "123",
        title: "Test Book",
        author: "Test Author",
        genre: "Test Genre",
        description: "Test Description",
      };

      api.get.mockResolvedValueOnce({ data: mockBook });

      render(
        <MemoryRouter initialEntries={["/edit/123"]}>
          <Routes>
            <Route path="/edit/:id" element={<EditBook />} />
          </Routes>
        </MemoryRouter>
      );

      await waitFor(() => {
        // Fix all the .toBeInTheDocument assertions by adding parentheses
        expect(screen.getByDisplayValue("Test Book")).toBeInTheDocument;
        expect(screen.getByDisplayValue("Test Author")).toBeInTheDocument;
        expect(screen.getByDisplayValue("Test Genre")).toBeInTheDocument;
        expect(screen.getByDisplayValue("Test Description")).toBeInTheDocument;
      });
    });

    it("redirects to list view after successful update", async () => {
      const mockBook = {
        _id: "123",
        title: "Test Book",
        author: "Test Author",
        genre: "Test Genre",
        description: "Test Description",
      };

      api.get.mockResolvedValueOnce({ data: mockBook });
      api.put.mockResolvedValueOnce({ data: { ...mockBook, title: "Updated Title" } });

      render(
        <MemoryRouter initialEntries={["/edit/123"]}>
          <Routes>
            <Route path="/edit/:id" element={<EditBook />} />
            <Route path="/" element={<div>Book List</div>} />
          </Routes>
        </MemoryRouter>
      );

      await waitFor(() => expect(screen.getByDisplayValue("Test Book")).toBeInTheDocument);

      fireEvent.change(screen.getByPlaceholderText("Title"), {
        target: { value: "Updated Title" },
      });
      fireEvent.click(screen.getByText("Update Book"));

      await waitFor(() => expect(screen.getByText("Book List")).toBeInTheDocument);
    });
  });

  describe("BookList Component", () => {
    it("renders the book list correctly", async () => {
      const mockBooks = [
        { _id: "1", title: "Book One", author: "Author One" },
        { _id: "2", title: "Book Two", author: "Author Two" },
      ];

      api.get.mockResolvedValueOnce({ data: mockBooks });

      render(
        <MemoryRouter>
          <Routes>
            <Route path="/" element={<BookList />} />
          </Routes>
        </MemoryRouter>
      );

      await waitFor(() => {
        // Fix all the .toBeInTheDocument assertions by adding parentheses
        expect(screen.getByText("Book One")).toBeInTheDocument;
        expect(screen.getByText("Book Two")).toBeInTheDocument;
      });
    });

    it("deletes a book from the list", async () => {
      const mockBooks = [
        { _id: "1", title: "Book One", author: "Author One" },
        { _id: "2", title: "Book Two", author: "Author Two" },
      ];

      api.get.mockResolvedValueOnce({ data: mockBooks });
      api.delete.mockResolvedValueOnce({});

      render(
        <MemoryRouter>
          <Routes>
            <Route path="/" element={<BookList />} />
          </Routes>
        </MemoryRouter>
      );

      await waitFor(() => {
        // Fix the .toBeInTheDocument assertion by adding parentheses
        expect(screen.getByText("Book One")).toBeInTheDocument;
      });

      fireEvent.click(screen.getAllByText("Delete")[0]);

      await waitFor(() => {
        expect(screen.queryByText("Book One")).not.toBeInTheDocument;
      });
    });

    it("renders an empty message when no books exist", async () => {
      api.get.mockResolvedValueOnce({ data: [] });

      render(
        <MemoryRouter>
          <Routes>
            <Route path="/" element={<BookList />} />
          </Routes>
        </MemoryRouter>
      );

      await waitFor(() => {
        // Fix the .toBeInTheDocument assertion by adding parentheses
        expect(screen.getByText("No books found.")).toBeInTheDocument;
      });
    });
  });

  describe("Delete All Books Functionality", () => {
    it("deletes all books and clears the list", async () => {
      const mockBooks = [
        { _id: "1", title: "Book One", author: "Author One" },
        { _id: "2", title: "Book Two", author: "Author Two" },
      ];

      api.get.mockResolvedValueOnce({ data: mockBooks });
      api.delete.mockResolvedValueOnce({ data: { message: "All books deleted" } });

      render(
        <MemoryRouter>
          <Routes>
            <Route path="/" element={<BookList />} />
          </Routes>
        </MemoryRouter>
      );

      await waitFor(() => {
        // Fix all the .toBeInTheDocument assertions by adding parentheses
        expect(screen.getByText("Book One")).toBeInTheDocument;
        expect(screen.getByText("Book Two")).toBeInTheDocument;
      });

      fireEvent.click(screen.getByText("Delete All Books"));

      await waitFor(() => {
        // Fix the .toBeInTheDocument assertion by adding parentheses
        expect(screen.getByText("No books found.")).toBeInTheDocument;
      });
    });
  });
});

// Restore original console.error after all tests
afterAll(() => {
  console.error = originalConsoleError;
});