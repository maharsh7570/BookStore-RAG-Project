import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import React from "react";
import Home from "./pages/Home";
import Books from "./pages/Books";
import AddBook from "./pages/AddBook";
import EditBook from "./pages/EditBook";
import Login from "./pages/login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import Cart from "./pages/Cart";
import AdminRoute from "./components/AdminRoute";
import RagChat from "./pages/RagChat";



function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books />} />
        {/* <Route path="/add" element={<AddBook />} />
        <Route path="/edit/:id" element={<EditBook />} /> */}
        <Route path="/add" element={ <ProtectedRoute> <AddBook /> </ProtectedRoute>}/>
        <Route path="/edit/:id" element={  <AdminRoute><EditBook /> </AdminRoute>}/>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/rag" element={<RagChat />} />

      </Routes>
    </>
  );
}

export default App;





