import Navbar from "./components/navbar"
import { Routes,Router, Route } from "react-router-dom"
import Homepage from "./pages/Homepage"
import Addbookpage from "./pages/Addbook"
import BookDetails from "./pages/BookDetails"


function App(){
  return <div className=" font-mono bg-blue-100 ">
    <Navbar />
    <Routes >
    <Route  path="/" element={<Homepage />} />
     <Route  path="/Add-book" element={<Addbookpage />} />
      <Route path="/book/:id" element={<BookDetails/>} />
     </Routes>

  </div>
}

export default App