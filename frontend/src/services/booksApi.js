import { apiFetch } from "./apiClient";

const BASE_URL = "http://localhost:5260/api/books";

export async function getBooks() {
  const res = await apiFetch(BASE_URL);
  if (!res.ok) throw new Error("Failed to fetch books");
  return res.json();
}

export async function addBook(book) {
  const res = await apiFetch(BASE_URL, {
    method: "POST",
    body: JSON.stringify(book),
  });
  return res.json();
}

export async function updateBook(id, book) {
  const res = await apiFetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    body: JSON.stringify(book),
  });
  return res.json();
}

export async function deleteBook(id) {
  const res = await apiFetch(`http://localhost:5260/api/books/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete book");
  }
}

export async function getBookById(id) {
  const res = await apiFetch(`${BASE_URL}/${id}`);
  if (!res.ok) throw new Error("Book not found");
  return res.json();
}
