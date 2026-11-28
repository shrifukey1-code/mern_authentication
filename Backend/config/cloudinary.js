import {v2 as cloudinary} from 'cloudinary';
import fs from 'fs';
import dotenv from 'dotenv';
dotenv.config();


cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET
})

//for upload file//

export const uploadImageonCloudinary = async(filePath) => {

    try { 
    const image = await cloudinary.uploader.upload(filePath)
    console.log(image)
    fs.unlinkSync(filePath);
    return image.secure_url;

    } catch (error) {
        fs.unlinkSync(filePath);
        console.log(error)
    }
}
