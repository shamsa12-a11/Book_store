import { FaPlusSquare, FaHome } from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="bg-blue-100">
      <div className="container max-auto flex justify-between items-center px-5 py-2">
       <Link to="/"><h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-950 bg-clip-text text-transparent">
          Bookstore
        </h1>
        </Link> 
        <div>
         <Link to="/"><button className="text-lg mr-2 border-2 border-blue-300 rounded">
            <span className="flex items-center gap-2"><FaHome className="inline-block" /> Home</span>
          </button>
          </Link> 
          <Link to="/Add-book">
          <button className="text-lg mr-2 border-2 border-blue-300 rounded ">
            <span className="flex items-center gap-2">
            <FaPlusSquare  className="inline-block"/> Addbook
             </span>
          </button>
          </Link> 
         
        </div>
      </div>
    </div>
  );
}

export default Navbar;
