import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Brand */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-wide hover:text-blue-400 transition"
        >
          BookStore
        </Link>
        <Link to="/rag">Document Q&A</Link>


        {/* Center Links */}
        <div className="flex gap-6 text-sm font-medium">
          <NavLink
            to="/books"
            className={({ isActive }) =>
              isActive ? "text-blue-400" : "hover:text-blue-300"
            }
          >
            Books
          </NavLink>


          {isAdmin && (
            <NavLink
              to="/add"
              className={({ isActive }) =>
                isActive ? "text-blue-400" : "hover:text-blue-300"
              }
            >
              Add Book
            </NavLink>
          )}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4 text-sm">
          {isAuthenticated ? (
            <>
              <span className="text-gray-300">{user.email}</span>
              <button
                onClick={logout}
                className="px-4 py-1.5 rounded bg-red-600 hover:bg-red-500"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="hover:text-blue-300">
                Login
              </NavLink>
              <NavLink
                to="/register"
                className="px-4 py-1.5 rounded bg-blue-600 hover:bg-blue-500"
              >
                Register
              </NavLink>
            </>
          )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
