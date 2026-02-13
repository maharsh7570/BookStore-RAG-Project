import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addBook } from "../services/booksApi";
import {useBooks} from "../context/booksContext" 

function AddBook() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);


  const {createBook} = useBooks();

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newBook = {
      title,
      price: Number(price),
      quantity: Number(quantity),
    };

    try {
      setLoading(true);
      await createBook(newBook);
      navigate("/books");
    } catch (err) {
      console.error(err);
      alert("Failed to add book");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-9 max-w-md">
      <h2 className="text-2xl font-bold mb-4">Add Book</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-4 w-full"
          required
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border p-4 w-full"
          required
        />

        <input
          type="number"
          min="1"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="border p-4 w-full"
        />

        <button
          type="submit"
          disabled={loading}
          className={`w-full p-2 text-white ${
            loading ? "bg-gray-400" : "bg-blue-600"
          }`}
        >
          {loading ? "Saving..." : "Add Book"}
        </button>
      </form>
    </div>
  );
}

export default AddBook;
