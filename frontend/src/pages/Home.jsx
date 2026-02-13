import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";
import { useBooks } from "../context/booksContext";
import { useAuth } from "../context/AuthContext";

function Home() {
  const { books, loading } = useBooks();
  const { isAuthenticated, user } = useAuth();

  // Derived stats
  const totalBooks = books.length;

  const totalQuantity = useMemo(() => {
    return books.reduce((sum, b) => sum + (Number(b.quantity) || 0), 0);
  }, [books]);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">BookStore Dashboard </h1>
          <p className="text-gray-600 mt-1">
            Clean, fast, and scalable React architecture.
          </p>
        </div>

        <div className="flex gap-3">
          <Link
            to="/books"
            className="px-4 py-2 rounded bg-gray-900 text-white"
          >
            View Books
          </Link>

          {isAuthenticated && (
            <Link
              to="/add"
              className="px-4 py-2 rounded bg-blue-600 text-white"
            >
              Add Book
            </Link>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 mt-6 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Total Books" value={loading ? "..." : totalBooks} />
        <StatCard
          title="Total Quantity"
          value={loading ? "..." : totalQuantity}
        />
        <StatCard
          title="User"
          value={isAuthenticated ? user.email : "Guest"}
          subtitle={isAuthenticated ? "Logged in" : "Please login to add/edit"}
        />
      </div>

      {/* Recent Books */}
      <div className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Recent Books</h2>
          <Link to="/books" className="text-blue-600 hover:underline">
            See all
          </Link>
        </div>

        {/* Loading */}
        {loading && (
          <p className="mt-3 text-gray-600">Loading recent books...</p>
        )}

        {/* Empty State */}
        {!loading && books.length === 0 && (
          <div className="mt-3 border rounded p-4 text-gray-600">
            No books yet. Click <b>Add Book</b> to get started.
          </div>
        )}

        {/* Books List */}
        {!loading && books.length > 0 && (
          <div className="mt-3 grid gap-3">
            {books.slice(0, 3).map((b) => (
              <div
                key={b.id}
                className="border rounded p-4 flex items-center justify-between"
              >
                <div>
                  <p className="font-semibold">{b.title}</p>
                  <p className="text-sm text-gray-600">
                    ${b.price} • Qty: {b.quantity}
                  </p>
                </div>

                <Link
                  to={`/edit/${b.id}`}
                  className="text-blue-600 hover:underline"
                >
                  Edit
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
