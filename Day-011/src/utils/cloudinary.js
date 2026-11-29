import {v2 as cloudinary} from 'cloudinary';
import fs from 'fs';
import dotenv from 'dotenv';
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});


const uploadOnCloudinary = async (localFilePath) => {
    try{
        if(!localFilePath){
            throw new Error("File path is required");
        }
        // Upload the file to Cloudinary
        const response = await cloudinary.uploader.upload(localFilePath, {resource_type: "auto"});
        // file uploaded successfully
        return response;

    }catch(error){
        fs.unlinkSync(localFilePath); // Delete the local file if upload fails
        throw new Error(`Failed to upload file to Cloudinary: ${error.message}`);
    }
}

export default uploadOnCloudinary;