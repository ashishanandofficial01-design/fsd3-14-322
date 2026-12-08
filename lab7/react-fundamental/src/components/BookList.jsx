// Import Book component
import Book from "./Book";

// Create BookList component
export default function BookList() {

  return (
    <>
      {/* Book list heading */}
      <h2>Book List</h2>

      <p>Welcome to my book collection.</p>

      {/* Render Book component multiple times */}
      <Book />
      <Book />
      <Book />
    </>
  );
}
