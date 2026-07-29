import jwt from "jsonwebtoken";
import ApiError from "../utils/ApiError.js";
import User from "../Models/User.js";



const jwtVerify = async (req, res, next) => {
    
    const token = req.cookies.token;

    if (!token) {
        return next(new ApiError(401, "Unauthorized"));
    }

    try{
        const decodedUser = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decodedUser.id);
        if(!user) {
            return next(new ApiError(401, "Unauthorized"));
        }

        req.user = user;
        next();
    } catch (error) { 
        return res.status(401).json({statusCode: 401, message: "Invalid token" });
    }
}