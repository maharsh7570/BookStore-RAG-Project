import { useState } from "react";
import { Link } from "react-router-dom";
// import { removeBook } from "../services/booksApi";
import { useAuth } from "../context/authContext";

function BookCard({ book, onDelete }) {
  const [deleting, setDeleting] = useState(false);

  const {isAdmin} = useAuth();

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${book.title}"?`)) return;

    try {
      setDeleting(true);
      await onDelete(book.id); // call context
    } catch {
      alert("Failed to delete book");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="border p-4 rounded-lg shadow-sm">
      <h3 className="font-bold text-lg">{book.title}</h3>

      <div className="text-gray-700 mt-1">
        <p>Price: ${book.price}</p>
        <p>Qty: {book.quantity}</p>
      </div>
{isAdmin && ( <div className="flex gap-4 mt-4">
        <Link
          to={`/edit/${book.id}`}
          className="text-blue-600 hover:underline"
        >
          Edit
        </Link>

        <button
          onClick={handleDelete}
          disabled={deleting}
          className={`text-red-600 ${
            deleting ? "opacity-40 cursor-not-allowed" : "hover:underline"
          }`}
        >
          {deleting ? "Deleting..." : "Delete"}
        </button>
      </div>)}
     
    </div>
  );
}

export default BookCard;
