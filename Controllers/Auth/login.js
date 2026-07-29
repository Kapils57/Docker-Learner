import asyncHandler from "../../utils/AsyncHandler.js";
import ApiError from "../../utils/ApiError.js";
import ApiResponse from "../../utils/ApiResponse.js";
import User from "../../Models/user.model.js";

const login = asyncHandler(async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return next(new ApiError(400, "Email and password are required"));
    }

    const user = await User.findOne({ email });
    if (!user) {
        return next(new ApiError(404, "User not found"));
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return next(new ApiError(401, "Invalid credentials"));
    }

    const token = jwt.sign({ 
        id: user._id,
        email: user.email
     }, process.env.JWT_SECRET, { expiresIn: "1h" });
    

    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 3600000 // 1 hour
    });

    return res.status(200).json(new ApiResponse(200, "Login successful", { token }));

})

export default login;