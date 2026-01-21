import { useState } from "react"
import { usebookstore } from "../store/Bookstore"

function Addbookpage(){
    const {saveBook}=usebookstore()
    const [newBook,setnewBook]=useState({
        title:"",
        author:"",
        description:"",
        language:"",
        cover_image:"",
        price:""
    })
    const handlesave = async()=>{
      const{success ,message}=  await saveBook(newBook)
      console.log(success),
      console.log(message)

    }

    return <div className="container p-4 mx-auto">
       <h1 className=" text-3xl text-center font-extrabold text-blue-900">Add new Book</h1>
       <div>
        <div className="flex flex-col gap-4 max-w-[800px] mx-auto bg-blue-50 p-6 rounded-lg shadow-md">
            {" "}
        <input  type="text" name="title" placeholder=" Book Title"  className="p-2 rounded " value={newBook.title} onChange={(e)=>setnewBook({...newBook, title:e.target.value})}/>
      <input type="text" name=" author" placeholder="Book Author" className="p-2 rounded "  value={newBook.author} onChange={(e)=>setnewBook({...newBook, author:e.target.value})}/>
    <input type="number" name="price" placeholder=" Book price" className="p-2 rounded "  value={newBook.price} onChange={(e)=>setnewBook({...newBook, price:e.target.value})}/>
      <input type="text" name=" language" placeholder="Book language" className="p-2 rounded "  value={newBook.language} onChange={(e)=>setnewBook({...newBook, language:e.target.value})}/>
      <input type="text" name=" image" placeholder="Book Cover Image URL" className="p-2 rounded "  value={newBook.cover_image} onChange={(e)=>setnewBook({...newBook, cover_image:e.target.value})}/>
      <textarea name="description" placeholder="Book Description " className="rounded p-2 "  value={newBook.description} onChange={(e)=>setnewBook({...newBook, description:e.target.value})}></textarea>
      <button onClick={handlesave} className="p-2 bg-gradient-to-r from-cyan-400  to-blue-500 text-gray-7000 rounded">save Book</button>

        </div>
    

       </div>

    </div>
}
export default Addbookpage