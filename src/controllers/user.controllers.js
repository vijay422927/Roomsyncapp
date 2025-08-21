import { Apierror } from "../utils/Apierrors.js";
import {Apiresponse} from "../utils/Apiresponse.js";
import {Asynchanler} from "../utils/Asynchhandler.js";
import User from "../models/user.model.js";

const registeruser=Asynchanler(async (req,res) => {
    const {username,email,password}=req.body;
    if(!username || !email || !password)
    {
        throw new Apierror(400,"all fields are required");
    }
    const existuser=await User.findOne({
        $or:[{email},{username}]
    });
    if(existuser)
    {
        throw new Apierror(409,"alredy exist")
    }
    const finaluser=await User.create(
        {
            username:username.toLowerCase(),
            email:email.toLowerCase(),
            password

        }
    );
    const newuser=await User.findById(finaluser._id).select('-password -refreshToken');
    if(!newuser)
    {
        throw new Apierror(400,"something went wrong")
    }
    res.status(200).json
    (new Apiresponse(200,"registered succesfully",newuser));
});
const userlogin=Asynchanler(async (req,res) => {
    //take from request
    const{email,password}=req.body;
    //check all required
    if(!email || !password)
    {
        throw new Apierror(400,"all fields are required");
    }
    //check exist
    const existuser_=await User.findOne({email});
    if(!existuser_)
    {
        throw new Apierror(409,"user dosenot exist");
    }
    const ispas=await existuser_.isPasswordCorrect(password);
    if(!ispas)
    {
        throw new Apierror(401,"password incorrect");
    }
   const accestoken=existuser_.GenarateAccessToken();
   const refreshToken=existuser_.GenarateRefreshToken();
     existuser_.refreshToken = refreshToken;
    await existuser_.save();
   res.status(200).json(
    new Apiresponse(
        200,
        {
             user: {
                _id: existuser_._id,
                name: existuser_.username,
                email: existuser_.email,
             
            },
            accestoken,
            refreshToken

        },
        "login succesfull"
    )
   );

    });

    //logout
    const logout=Asynchanler(async (req,res) => {
        const user=req.user._id;
        const finduser=await User.findById(user);
        if(!finduser)
        {
            throw new Apierror(404,"user not found");
        }
        finduser.refreshToken=null;
        await finduser.save();
        res.status(200).json(
            new Apiresponse(200,null,"logout succefully")
        );
        
    });
export {registeruser,userlogin,logout};