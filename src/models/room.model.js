import mongoose from "mongoose";
import { Schema } from "mongoose";
const roomschema=new Schema
(
    {
        owner:
        {
            type:Schema.Types.ObjectId,
            ref:"User",
            required:true
        },
        title:
        {
            type:String,
            required:true
        },
        location:
        {
            type:String,
            required:true,
            lowercase:true
        },
        size:
        {
            type:Number,
            required:true
        },
        Rent:
        {
            type:Number,
            required:true
        },
        Image:
        {
            type:String,
            required:true
        },
        phonenumber:
        {
            type:Number,
            required:true
        }
    },
    {
        timestamps:true
    }
);
const Room=mongoose.model("Room",roomschema);
export default Room;