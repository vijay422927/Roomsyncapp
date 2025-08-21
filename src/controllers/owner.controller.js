import Room from "../models/room.model.js";
import { Apierror } from "../utils/Apierrors.js";
import { Apiresponse } from "../utils/Apiresponse.js";
import { Asynchanler } from "../utils/Asynchhandler.js";

const roomdetails = Asynchanler(async (req, res) => {
    const ownerId = req.user._id; 
    const { title, location, size, Rent,phonenumber } = req.body; 
    const imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

    // Validate required fields
    if (!title || !location || !size || !Rent || !imageUrl || !phonenumber) {
        throw new Apierror(400, "All fields are required");
    }

    const newRoom = await Room.create({
        owner: ownerId,
        title,
        location,
        size,
        Rent, 
        phonenumber,
        Image: imageUrl 
    });

    res.status(200).json(
        new Apiresponse(200, newRoom, "Room details saved successfully")
    );
});
//fetch all rooms
const myrooms=Asynchanler(async (req,res) => {
    const myroom=await Room.find({owner:req.user._id});
    if(!myroom || myroom.length==0)
    {
        throw new Apierror(404,"Rooms are not found");
    }
    res.status(200).json(
        new Apiresponse(200,myroom,"rooms fetched succesfully")
    )
    
});
// delete rooms
const deletRooms=Asynchanler(async (req,res) => {
    const ownerIds=req.user._id;
    const roomid=req.params.id;
    const delrooms=await Room.findOne({_id:roomid,owner:ownerIds});
    if(!delrooms)
    {
        throw new Apierror(404,"room not found");
    }
    await Room.deleteOne({_id:roomid});
    res.status(200).json(
        new Apiresponse(200,null,"delete rooms succesfully")
    )

})
export  {roomdetails,myrooms,deletRooms};
