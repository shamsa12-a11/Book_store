import { FiTrash, FiEdit } from "react-icons/fi";
import { CgMoreO } from "react-icons/cg";
import { usebookstore } from "../store/Bookstore";
import Modal from "react-modal";
import { useState } from "react";
import { Link } from "react-router-dom";

Modal.setAppElement("#root");

function Bookcards({ book }) {
  const { deleteBook, updateBook } = usebookstore();
  const [isEditOpen, setIsEditOpen] = useState(false);

  const [form, setForm] = useState({
    title: book.title,
    author: book.author,
    price: book.price,
    language: book.language,
    description: book.description,
    cover_image: book.cover_image,
  });

  const handleUpdate = async () => {
    const { success, message } = await updateBook(book._id, form);
    alert(message);
    if (success) setIsEditOpen(false);
  };

  const handleDelete = async () => {
    const confirm = window.confirm("Ma hubtaa inaad tirtirayso book-kan?");
    if (!confirm) return;

    const { success, message } = await deleteBook(book._id);
    alert(message);
  };

  return (
    <div className="bg-blue-50 flex-1 p-4 px-6 rounded-xl shadow-md">
      <img
        className="w-full rounded-lg h-72 object-cover"
        src={book.cover_image || "https://via.placeholder.com/300x400"}
        alt={book.title}
      />

      <h2 className="text-2xl font-bold text-blue-800 flex justify-between mt-2">
        <span>{book.title}</span>
        <span>{book.price ? `$${book.price}` : "No price"}</span>
      </h2>

      <hr className="my-2" />

      <div className="text-blue-800 text-2xl">
        <p>Author: {book.author}</p>
        <p>Language: {book.language}</p>
        <p>Uploaded: {new Date(book.createdAt).toLocaleDateString()}</p>
        <p>Updated: {new Date(book.updatedAt).toLocaleDateString()}</p>
        {/* ✅ Description visible */}
        <p className="mt-2 text-blue-800">{book.description}</p>
      </div>

      <div className="flex items-center gap-2 mt-3">
        <Link to={`/book/${book._id}`}><button className="text-xl text-red-700 hover:text-red-800 flex items-center gap-1">
          <CgMoreO /> More
        </button>
        </Link>

        <button
          onClick={() => setIsEditOpen(true)}
          className="text-xl text-green-700 hover:text-green-800 flex items-center gap-1"
        >
          <FiEdit /> Edit
        </button>

        <button
          onClick={handleDelete}
          className="text-xl text-red-600 hover:text-red-800 flex items-center gap-1"
        >
          <FiTrash /> Delete
        </button>
      </div>

      {/* ================= EDIT MODAL ================= */}
      <Modal
        isOpen={isEditOpen}
        onRequestClose={() => setIsEditOpen(false)}
        className="bg-white p-6 rounded-lg max-w-lg mx-auto mt-24 shadow-xl"
        overlayClassName="fixed inset-0 bg-black/50 flex justify-center"
      >
        <h2 className="text-2xl font-bold mb-4">Edit Book</h2>

        <input
          className="w-full p-2 border rounded mb-2"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Title"
        />
        <input
          className="w-full p-2 border rounded mb-2"
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
          placeholder="Author"
        />
        <input
          className="w-full p-2 border rounded mb-2"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          placeholder="Price"
          type="number"
        />
        <input
          className="w-full p-2 border rounded mb-2"
          value={form.language}
          onChange={(e) => setForm({ ...form, language: e.target.value })}
          placeholder="Language"
        />
        <textarea
          className="w-full p-2 border rounded mb-2"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Description"
        />
        <input
          className="w-full p-2 border rounded mb-2"
          value={form.cover_image}
          onChange={(e) => setForm({ ...form, cover_image: e.target.value })}
          placeholder="Cover Image URL"
        />

        <div className="flex justify-end gap-3 mt-4">
          <button
            onClick={() => setIsEditOpen(false)}
            className="px-4 py-2 bg-gray-300 rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleUpdate}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Save
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default Bookcards;
