import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";
import {uploadOnCloudinary} from "../utils/cloudinary.js";
import { User } from "../models/user.model.js";
import ApiResponse from "../utils/apiResponse.js";

const registerUser = asyncHandler(async (req, res) => {
    // get user details from frontend
    const { fullname, email, username, password } = req.body || {};
    console.log(req.body);

    // validation of user details
    if (
        [fullname, email, username, password].some((field) => field?.trim() === "")
    ) {
        throw new ApiError(400, "All fields are required");
    }

    // check if user already exists
   const existingUser = await User.findOne({ 
        $or : [
            { email: email },
            { username: username }
        ]
     })

     if (existingUser) {
        throw new ApiError(409, "User already exists");
     }

    // check for image, check for avatar
    const avatarLocalPath = req.files?.avatar?.[0]?.path;
    const coverImageLocalPath = req.files?.coverImage?.[0]?.path;

    if(!avatarLocalPath) { 
        throw new ApiError(400, "Avatar is required");
    }

    // upload them to cloudinary, avatar
    const avatar = await uploadOnCloudinary(avatarLocalPath);
    // upload cover image to cloudinary
    const coverImage = coverImageLocalPath ? await uploadOnCloudinary(coverImageLocalPath) : null;

    // create user object -- create entry in database
    const user = await User.create({
        fullname,
        email,
        username,
        password,
        avatar: avatar.url,
        coverImage: coverImage?.url || ""
    });

    // remove password and refresh token field from response
    const createdUser = await User.findById(user._id).select("-password -refreshToken");

      // check for user creation
    if(!createdUser) {
        throw new ApiError(500, "User creation failed");
    }

    // return response to frontend
    return res.status(200).json(
        new ApiResponse(200, createdUser, "User registered successfully")
    );
});

export { registerUser };