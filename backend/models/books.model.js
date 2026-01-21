import mongoose from "mongoose";
const BookSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true

    },
    author:{
        type:String,
        required:true,

    },
    description:{
        type:String,
        required:true
    },
    language:{
        type:String,
        required:true
    },
    cover_image:{
        type:String

    },
    price:{
        type:Number,
        required:true
    },

}, 
{timestamps:true})
// model
const Book =mongoose.model("Book", BookSchema)
export default Book