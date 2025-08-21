import mongoose from "mongoose";
import { Schema } from "mongoose";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken';

const userschema = new Schema({
    username:
    {
        type: String,
        required: true,
        index: true,
        trim: true
    },
    email:
    {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    password:
    {
        type: String,
        required: [true, "mustneede"]
    },
    refreshToken:
    {
        type: String,
        select: false
    }
},
    {
        timestamps: true

    }
);

//hash the password before save
userschema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

//comparing password
userschema.methods.isPasswordCorrect=(async function (password) {
    return await bcrypt.compare(password, this.password);

});

//generate accestoken
userschema.methods.GenarateAccessToken=(function () {
    return jwt.sign
        ({
            _id: this._id,
            username: this.username,
            email: this.email
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn:process.env.ACCESS_TOKEN_EXPIRY
        }
            
        )
});


//generate refreshtoken
userschema.methods.GenarateRefreshToken=(function()
{
    return jwt.sign(
        {
            _id:this._id
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn:process.env.REFRESH_TOKEN_EXPIRY
        }
    )
})
const User = mongoose.model("User", userschema);
export default User;
