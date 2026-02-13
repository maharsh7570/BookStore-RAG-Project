import { useBooks } from "../context/booksContext";
import { useMemo } from "react";

function Cart() {
  const { books } = useBooks();

  const totalQuantity = useMemo(() => {
    return books.reduce((sum, b) => sum + b.quantity, 0);
  }, [books]);

  const totalPrice = useMemo(() => {
    return books.reduce((sum, b) => sum + b.price * b.quantity, 0);
  }, [books]);

  return (
    <div className="p-6 max-w-lg">
      <h1 className="text-2xl font-bold mb-4">Cart Summary</h1>

      {books.length === 0 && (
        <p className="text-gray-600">Your cart is empty.</p>
      )}

      {books.length > 0 && (
        <>
          <ul className="mb-4">
            {books.map((b) => (
              <li key={b.id} className="flex justify-between py-1">
                <span>{b.title}</span>
                <span>
                  {b.quantity} × ${b.price}
                </span>
              </li>
            ))}
          </ul>

          <hr />

          <div className="mt-3">
            <p>Total Items: <b>{totalQuantity}</b></p>
            <p>Total Price: <b>${totalPrice.toFixed(2)}</b></p>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
