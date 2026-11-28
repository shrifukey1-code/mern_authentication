import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const checkAuth = (req, res, next) => {
    try {
        const token = req.cookies.token;
        
        if (!token) {
            return res.status(401).json({message: "User is not authenticated - no token provided"});
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        if (!decoded || !decoded.id) {
            return res.status(401).json({message: "Invalid token - no user ID found"});
        }

        req.userId = decoded.id;
        next();

    } catch (error) {
        console.log("Auth error:", error.message);
        return res.status(401).json({message: "Authentication failed", error: error.message});
    }
}