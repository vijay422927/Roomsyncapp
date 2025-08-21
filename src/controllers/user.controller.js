import { Apierror } from "../utils/Apierrors.js";
import { Apiresponse } from "../utils/Apiresponse.js";
import { Asynchanler } from "../utils/Asynchhandler.js";
import Room from "../models/room.model.js";
const searchRoom =Asynchanler(async (req,res) => {
    const{location}=req.query;
    if(!location)
    {
        throw new Apierror(401,"location is required");
    }
    const flocation=location.toLowerCase();
    const serchuserrooms=await Room.find({location:flocation});
    if(!serchuserrooms || serchuserrooms.length==0)
    {
        throw new Apierror(404,"rooms not found");
        
    }
    
    res.status(200).json(
            new Apiresponse(200,serchuserrooms,"fetched succefully")
    );
});
export default searchRoom;