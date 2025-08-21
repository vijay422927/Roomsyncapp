import mongoose from "mongoose";
import { Schema } from "mongoose";
import Room from "./room.model.js";
import User from "./user.model.js";
const bookingschema=new Schema(
       {
        room:
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:Room,
            required:true
        },
        user:
        {
             type:mongoose.Schema.Types.ObjectId,
             ref:User,
            required:true
        },
        owner:
        {
             type:mongoose.Schema.Types.ObjectId,
            ref:User,
            required:true
        },
        status: { type: String, default: "pending" }
       },
       {
        timestamps:true
       }
);
const Book=mongoose.model("Book",bookingschema);
export default Book;