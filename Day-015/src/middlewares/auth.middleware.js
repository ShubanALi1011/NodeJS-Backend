import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

const verifyJWT = asyncHandler(async (req, res, next) => {
    // Get token from cookie
    const accessToken = req.cookies?.accessToken;

    // If token is not found in cookie, check Authorization header
    const authHeader = req.headers.authorization;

    const token =
        accessToken || 
        (authHeader?.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : null);

    // No token
    if (!token) {
        throw new ApiError(401, "Access token is required");
    }

    // Verify token
    let decodedToken;

    try {
        decodedToken = jwt.verify(
            token,
            process.env.ACCESS_TOKEN_SECRET
        );
    } catch (error) {
        throw new ApiError(401, "Invalid or expired access token");
    }

    // Find user from decoded token
    const user = await User.findById(decodedToken._id).select(
        "-password -refreshToken"
    );

    // User doesn't exist
    if (!user) {
        throw new ApiError(404, "User not found");
    }

    // Attach user to request
    req.user = user;

    // Move to next middleware/controller
    next();
});

export { verifyJWT };