import { useEffect } from "react";
import { usebookstore } from "../store/Bookstore";
import Bookcards from "../components/Bookcard";
import { Link } from "react-router-dom";

function Homepage() {
  const { getbooks, books } = usebookstore();

  useEffect(() => {
    getbooks();
  }, [getbooks]);

  console.log(books);

  return (
    <div className="container mx-auto p-2">
      <h1 className="text-4xl text-center my-4 font-bold text-blue-900 italic">
        All Books 📚
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {books.length === 0 ? (
          <h1 className="col-span-full text-center">There is no book avaible currently
          <Link className="ml-2 text-blue-900 underline" to="/Add-book" >Add new Book</Link></h1>
        ) : (
          books.map((book) => (
            <Bookcards  key={book._id}  book={book} />
          ))
        )}
      </div>
    </div>
  );
}

export default Homepage;
