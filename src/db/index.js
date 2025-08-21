import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config();
const connectdb=async ()=>
{
   try {
    const connectionInstance=mongoose.connect(`${process.env.DB_URL}/${process.env.DB_NAME}`);
    console.log('database is connected:',(await connectionInstance).connection.name);
    
   } catch (error) {
    console.log("database not connected",error);
    process.exit(1);
    
   }
};
export {connectdb};