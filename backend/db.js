import mongoose from "mongoose";
const connectdb=async()=>{
    try {
        const connection= await mongoose.connect(process.env.MONGO_ATLAS_DB_URL).then(()=>{
            console.log("connected to the mongodb")
        })
        
    } catch (error) {
        console.log(error.message)
        process.exit(1)
    }
}
export default connectdb