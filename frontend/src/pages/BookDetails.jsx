import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/books/${id}`);
        const data = await res.json();
        setBook(data.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchBook();
  }, [id]);

  if (!book) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto p-6 mt-10 bg-blue-50 rounded-lg shadow-md">
      <Link
        to="/"
        className="text-blue-700 underline mb-4 inline-block hover:text-blue-900"
      >
        &larr; Back to Homepage
      </Link>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Left side - Book Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            className="w-full h-auto max-h-[500px] object-cover rounded-lg shadow"
            src={book.cover_image || "https://via.placeholder.com/400x600"}
            alt={book.title}
          />
        </div>

        {/* Right side - Book Details */}
        <div className="md:w-1/2 flex flex-col gap-3">
          <h1 className="text-4xl font-bold text-blue-800">{book.title}</h1>
          <p className="text-xl text-blue-700">Author: {book.author}</p>
          <p className="text-xl text-blue-700">Language: {book.language}</p>
          <p className="text-xl text-blue-700">
            Price: {book.price ? `$${book.price}` : "No price"}
          </p>
          <p className="mt-4 text-blue-600">{book.description}</p>
          <p className="text-gray-500 mt-2">
            Uploaded: {new Date(book.createdAt).toLocaleDateString()}
          </p>
          <p className="text-gray-500">
            Updated: {new Date(book.updatedAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
}

export default BookDetails;
