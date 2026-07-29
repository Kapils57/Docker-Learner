import ApiError from "./ApiError.js";

const asyncHandler = (fn) => {
    return async (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch((error) => {
            next(new ApiError(500, error.message || "Internal Server Error"));
        })
    }
}

export default asyncHandler;