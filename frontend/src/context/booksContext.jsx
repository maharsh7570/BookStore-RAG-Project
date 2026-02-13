import { createContext, useContext, useEffect, useState } from "react";
import { getBooks, addBook, deleteBook, updateBook } from "../services/booksApi";
import React from "react";


const BooksContext = createContext();

export function BooksProvider({ children }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const data = await getBooks();
      setBooks(data);
      setLoading(false);
    })();
  }, []);

  const createBook = async (book) => {
    const saved = await addBook(book);
    setBooks((prev) => [...prev, saved]);
  };

  const removeBook = async (id) => {
    await deleteBook(id);
    setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  //
  const editBook = async (id, updatedBook) => {
    const updated = await updateBook(id, updatedBook);

    setBooks((prev) =>
      prev.map((b) => (b.id === id ? updated : b))
    );
  };

  return (
    <BooksContext.Provider
      value={{ books, loading, createBook, removeBook, editBook }}
    >
      {children}
    </BooksContext.Provider>
  );
}

export function useBooks() {
  const ctx = useContext(BooksContext);
  if (!ctx) throw new Error("useBooks must be used inside BooksProvider");
  return ctx;
}
