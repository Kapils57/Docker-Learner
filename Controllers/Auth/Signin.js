import asyncHandler from "../../utils/AsyncHandler.js";
import ApiError from "../../utils/ApiError.js";
import ApiResponse from "../../utils/ApiResponse.js";
import User from "../../Models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const Signin = asyncHandler(async (req, res, next) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if(user) {
        return next(new ApiError(409,"Already registered, please login"));
    }

    const HashedPassword = await bcrypt.hash(password, 10);

    


    const newUser = await User.create({ 
        email, 
        password: HashedPassword
    });


    return res.status(201).json(new ApiResponse(201, "User created successfully"));

})

export default Signin;