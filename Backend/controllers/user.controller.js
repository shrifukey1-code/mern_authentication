import bcryptjs from "bcryptjs";
import { User } from "../models/user.model.js";
import { tokenGenerate } from "../config/token.js";
import { uploadImageonCloudinary } from "../config/cloudinary.js";

export const signUp = async(req,res) => {
    try {
        const {firstName, lastName, userName, email, password} = req.body;
        if(!firstName || !lastName || !userName || !email || !password){
            return res.status(400).json({message: "All fields are required"});
        }

        // console.log(req.file)
        let profileImage;
        if(req.file){
            profileImage = await uploadImageonCloudinary(req.file.path);
        }
        
        // Check if user with this email already exists
        const existingUser = await User.findOne({email: email});
        if(existingUser){
            return res.status(400).json({message: "User with this email already exists"});
        }
        
        // Hash the password
        const hashedPassword = await bcryptjs.hash(password, 10);
        
        // Create a new user in the database
        const user = await User.create({firstName, lastName, userName, email, password: hashedPassword, profileImage});
         
        //here we genrating token//
        let token = await tokenGenerate(user._id);

        //now we are creating cookies to pass token into cookies //
        res.cookie("token", token,{
             httpOnly: true,//means koi inspect krkr apne token ko chura nhi skta//
             secure: process.env.NODE_ENV === "production",//means agar ham production me hai to secure true hoga//par apan 
             sameSite: "strict",//means koi dusra domain se apne token ko access nhi kr skta//
             maxAge: 7 * 24 * 60 * 60 * 1000,//means token 7 din tak valid rahega//
        });

        return res.status(201).json({message: "User created successfully", user: {
            firstName, lastName, userName, email,
        }});

    } catch (error) {
         return res.status(500).json({message: "Internal Server Error", error: error.message});
    }
};
///now im making login page//

export const login = async (req,res) => {
    try {
        const {email, password} = req.body;
        if(!email || !password){
            return res.status(400).json({message: "All fields are required"});
        }
        // Check if user with this email already exists
        const existingUser = await User.findOne({email: email});
        if(!existingUser){
            return res.status(400).json({message: "User with this email does not exist"});
        }
        // Check if password is correct
        const isPasswordCorrect = await bcryptjs.compare(password, existingUser.password);
        if(!isPasswordCorrect){
            return res.status(400).json({message: "Incorrect password"});
        }
            //here we generating token//
            let token = await tokenGenerate(existingUser._id);

            //now we are creating cookies to pass token into cookies //
            res.cookie("token", token,{
                 httpOnly: true,//means koi inspect krkr apne token ko chura nhi skta//
                 secure: process.env.NODE_ENV === "production",//means agar ham production me hai to secure true hoga//par apan 
                 sameSite: "strict",//means koi dusra domain se apne token ko access nhi kr skta//
                 maxAge: 7 * 24 * 60 * 60 * 1000,//means token 7 din tak valid rahega//
            })
            return res.status(200).json({message: "User logged in successfully", user: {
                firstName: existingUser.firstName, lastName: existingUser.lastName, userName: existingUser.userName, email: existingUser.email,
            }});
    } catch (error) {
            console.log("Login error:", error);
            return res.status(500).json({message: "Internal Server Error", error: error.message});
    }
}

//logout user//

export const logout = async(req,res) => {
    try {
        res.clearCookie("token");
        return res.status(200).json({message: "User logged out successfully"});
    } catch (error) {
        return res.status(500).json({message: "Internal Server Error", error: error.message});
    }
}

//getUserData//

export const getUserData = async(req,res) => {
    try {
        const userId = req.userId;
        if(!userId){
            return res.status(400).json({message: "UserId not found in request"});
        }
        const user = await User.findById(userId);
        if(!user){
            return res.status(400).json({message: "User not found"});
        }
        return res.status(200).json(user);        
    } catch (error) {
        console.log("Error in getUserData:", error);
        return res.status(500).json({message: "Error in getting user data", error: error.message});
    }
}