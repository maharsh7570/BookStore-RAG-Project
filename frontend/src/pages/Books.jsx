  // import BookCard from "../components/BookCard";
  // import { useBooks } from "../context/booksContext";

  // function Books() {
  //   const { books, loading, removeBook } = useBooks();

  //   const handleDeleteFromUI = async(id) => {
  //     await removeBook(id);
  //   };

  //   if (loading) return <p className="p-6">Loading books...</p>;

  //   if (books.length === 0) {
  //     return (
  //       <div className="p-6">
  //         <h2 className="text-xl font-bold">No books available 📚</h2>
  //       </div>
  //     );
  //   }

  //   return (
  //     <div className="p-6">
  //       <h2 className="text-2xl font-bold mb-4">Books</h2>

  //       <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
  //         {books.map((book) => (
  //           <BookCard
  //             key={book.id}
  //             book={book}
  //             onDelete={removeBook}
  //           />
  //         ))}
  //       </div>
  //     </div>
  //   );
  // }

  // export default Books;




    import BookCard from "../components/BookCard";
  import { useBooks } from "../context/booksContext";

  function Books() {
    const { books, loading, removeBook } = useBooks();

    const handleDeleteFromUI = async(id) => {
      await removeBook(id);
    };

    if (loading) return <p className="p-6">Loading books...</p>;

    if (books.length === 0) {
      return (
        <div className="p-6">
          <h2 className="text-xl font-bold">No books available </h2>
        </div>
      );
    }

    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Books</h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onDelete={removeBook}
            />
          ))}
        </div>
      </div>
    );
  }
  

  export default Books;
