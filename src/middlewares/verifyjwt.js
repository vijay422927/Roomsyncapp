import { Apierror } from "../utils/Apierrors.js";
import User from "../models/user.model.js";
import jwt from 'jsonwebtoken';

const VerifyJwt = async (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1]; // fixed spelling
    console.log("Token received:", token);

    if (!token) {
        throw new Apierror(409, "Token required");
    }

    try {
        const decode = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        const user = await User.findById(decode._id).select('-password -refreshToken');

        if (!user) {
            throw new Apierror(404, "User not found");
        }

        req.user = user;
        next();
    } catch (error) {
        throw new Apierror(409, "Invalid or expired token");
    }
};

export { VerifyJwt };
