import { Apierror } from "../utils/Apierrors.js";
import { Apiresponse } from "../utils/Apiresponse.js";
import { Asynchanler } from "../utils/Asynchhandler.js";
import User from "../models/user.model.js";

import jwt from "jsonwebtoken";
const newAccess=Asynchanler(async (req,res) => {
    const{refreshToken}=req.body;
    if(!refreshToken)
    {
        throw new Apierror(404,"token not found");
    }

    const userfind=await User.findOne({refreshToken});
    if(!userfind)
    {
        throw new Apierror(404,"login first");
    }
    jwt.verify(refreshToken,process.env.REFRESH_TOKEN_SECRET,(err,decoded)=>
    {
        if(err || decoded._id !== userfind._id.toString())
        {
            throw new Apierror(401,"invalid refresh token");
        }
    });
    const newAccesstoken=userfind.GenarateAccessToken();
    console.log(newAccesstoken);
    
    res.status(200).json
    (
        new Apiresponse(200,{accestoken:newAccesstoken},"you get new acccestoken")
    );

});
export {newAccess};