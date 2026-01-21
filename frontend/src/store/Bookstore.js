import { create } from "zustand";

export const usebookstore = create((set) => ({
  books: [],

  getbooks: async () => {
    const res = await fetch("/api/books"); 
    const data = await res.json();
    set({ books: data.data });
  },

  saveBook: async (newBook) => {
    if (!newBook.title || !newBook.author || !newBook.price || !newBook.description) {
      return { success: false, message: "Please fill all the fields" };
    }

    const res = await fetch("/api/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newBook),
    });

    const data = await res.json();

    set((state) => ({
      books: [...state.books, data.data],
    }));

    return { success: true, message: "Book saved successfully" };
  },

  deleteBook: async (id) => {
    await fetch(`/api/books/${id}`, {
      method: "DELETE",
    });

    set((state) => ({
      books: state.books.filter((b) => b._id !== id),
    }));

    return { success: true, message: "Book deleted successfully" };
  },

  updateBook: async (id, updatedBook) => {
    try {
      const res = await fetch(`/api/books/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedBook),
      });

      const data = await res.json();

      if (!data.success) {
        return { success: false, message: data.message };
      }

      set((state) => ({
        books: state.books.map((b) => (b._id === id ? data.updatebook : b)),
      }));

      return { success: true, message: "Book updated successfully" };
    } catch (error) {
      return { success: false, message: error.message };
    }
  },
}));
