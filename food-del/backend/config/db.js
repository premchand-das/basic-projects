import mongoose from "mongoose";

export const  connectDB = async () =>{

    await mongoose.connect('mongodb+srv://premd7745:1234@cluster0.ktr3mvo.mongodb.net/food-del').then(()=>console.log("DB Connected"));
   
}


