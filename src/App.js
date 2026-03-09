import React, { useState } from "react";
import "./App.css";

function App() {

  const [books, setBooks] = useState([]);
  const [bookName, setBookName] = useState("");
  const [author, setAuthor] = useState("");
  const [publishDate, setPublishDate] = useState("");

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  const [search, setSearch] = useState("");

  // Add Book
  const handleSubmit = (e) => {
    e.preventDefault();

    if (bookName.trim() === "") return;

    const newBook = {
      id: books.length + 1,
      name: bookName,
      author: author,
      date: publishDate
    };

    setBooks([...books, newBook]);

    setBookName("");
    setAuthor("");
    setPublishDate("");
  };

  // Delete Book
  const deleteBook = (id) => {
    const updated = books.filter((book) => book.id !== id);
    setBooks(updated);
  };

  // Edit Book
  const startEdit = (book) => {
    setEditId(book.id);
    setEditName(book.name);
  };

  // Save Edit
  const saveEdit = (id) => {
    if (editName.trim() === "") return;

    const updated = books.map((book) =>
      book.id === id ? { ...book, name: editName } : book
    );

    setBooks(updated);
    setEditId(null);
  };

  // Cancel Edit
  const cancelEdit = () => {
    setEditId(null);
  };

  // Search Filter
  const filteredBooks = books.filter(
    (book) =>
      book.name.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <h1>Book List Management App</h1>

      {/* Add Book Form */}
      <form onSubmit={handleSubmit} className="form">

        <input
          type="text"
          placeholder="Book Name"
          value={bookName}
          onChange={(e) => setBookName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Author Name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <input
          type="date"
          value={publishDate}
          onChange={(e) => setPublishDate(e.target.value)}
        />

        <button type="submit">Add Book</button>

      </form>

      {/* Search */}
      <input
        className="search"
        type="text"
        placeholder="Search by book or author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Book Table */}

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Book Name</th>
            <th>Author</th>
            <th>Publish Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {filteredBooks.length === 0 ? (
            <tr>
              <td colSpan="5">No books found</td>
            </tr>
          ) : (
            filteredBooks.map((book) => (
              <tr key={book.id}>

                <td>{book.id}</td>

                <td>
                  {editId === book.id ? (
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  ) : (
                    book.name
                  )}
                </td>

                <td>{book.author}</td>
                <td>{book.date}</td>

                <td>

                  {editId === book.id ? (
                    <>
                      <button onClick={() => saveEdit(book.id)}>Save</button>
                      <button onClick={cancelEdit}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(book)}>Edit</button>
                      <button onClick={() => deleteBook(book.id)}>Delete</button>
                    </>
                  )}

                </td>

              </tr>
            ))
          )}

        </tbody>

      </table>

    </div>
  );
}

export default App;