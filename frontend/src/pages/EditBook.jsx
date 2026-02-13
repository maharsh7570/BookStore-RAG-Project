import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useBooks } from "../context/booksContext";

function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { books, editBook } = useBooks();

  const [form, setForm] = useState({
    title: "",
    price: "",
    quantity: "",
  });

  const [saving, setSaving] = useState(false);


    useEffect(() => {
    const book = books.find((b) => b.id === Number(id));
    if (book) {
      setForm({
        title: book.title,
        price: book.price,
        quantity: book.quantity,
      });
    }
  }, [id, books]);

    const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };
  const isValid =
    form.title.trim() !== "" &&
    Number(form.price) > 0 &&
    Number(form.quantity) >= 0;
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid) return;

    setSaving(true);

    await editBook(Number(id), {
      ...form,
      price: Number(form.price),
      quantity: Number(form.quantity),
    });

    setSaving(false);
    navigate("/books");
  };


  
    return (
    <div className="p-6 max-w-md">
      <h1 className="text-2xl font-bold mb-4">Edit Book</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          className="border p-2 rounded"
        />

        <input
          name="price"
          type="number"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
          className="border p-2 rounded"
        />

        <input
          name="quantity"
          type="number"
          value={form.quantity}
          onChange={handleChange}
          placeholder="Quantity"
          className="border p-2 rounded"
        />

        <div className="flex gap-3 mt-3">
          <button
            type="submit"
            disabled={!isValid || saving}
            className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/books")}
            className="px-4 py-2 border rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditBook;


