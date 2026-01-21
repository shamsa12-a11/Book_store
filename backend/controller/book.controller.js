import mongoose from "mongoose";
import Book from "../models/books.model.js";

export const GetBookById=async (req,res)=>{
  const {id}= req.params
  if(!mongoose.Types.ObjectId.isValid(id)){
    return res.status(404).json({
      success:false,
      message:"invalid bookid"

    })
    

  }
  try {
    const book=await Book.findById(id)
    res.status(200).json({success:true, data:book})
        
  } catch (error) {
    res.status(404).json({
      success:false,
      message:`error - ${error.message}`
    })
    
  }
}


export const getAllbooks = async (req, res) => {
  try {
    const books = await Book.find();

    res.status(200).json({
      success: true,
      data: books,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: `error - ${error.message}`,
    });
  }
};



export const savebook=async (req, res) => {
  const { title, price, author, description, language ,cover_image} = req.body;

  if (!title || !price || !author || !description || !language ) {
    return res.status(400).json({
      success: false,
      message: "Please fill all the fields",
    });
  }

  try {
    const newBook = new Book({ title, price, author, description, language ,cover_image});
    await newBook.save();

    res.status(201).json({
      success: true,
      data: newBook,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
// update book
export const updatebook=async (req,res)=>{
  const {id}=req.params;
  const newBookinfo=req.body;
  if(!mongoose.Types.ObjectId.isValid(id)){
  return res.status(404).json({
    success:false,
    message:"invalid bookid"
  })
}
try {
  const book=await Book.findByIdAndUpdate(id,newBookinfo,{new:true});
  return res.status(200).json({
    success:true,
    updatebook:book
  });
  
} catch (error) {
  res.status(404).json({
    success:false,
    message:`error ${error.message}`
  })
  
}

}

// dellte book
export const deletebook=async (req, res) =>{
  const {id}=req.params;
   if(!mongoose.Types.ObjectId.isValid(id)){
  return res.status(404).json({
    success:false,
    message:"invalid bookid"
  })
}
try {
  await Book.findByIdAndDelete(id)
  res.status(200).json({
    success:true,
    message:"book deleted succefull"
  })
  
} catch (error) {
  res.status(404).json({
    success:false,
    message:`error - ${error.message}`
  })
  
}
}



