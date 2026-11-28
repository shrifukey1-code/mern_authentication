import express from 'express';
import { getUserData, logout, signUp } from '../controllers/user.controller.js';
import { login } from '../controllers/user.controller.js';
import { upload } from '../middleware/multer.js';
import { checkAuth } from '../middleware/chechAuth.js';

export const authRouter = express.Router();

authRouter.post("/signup",upload.single("image"), signUp);
authRouter.post("/login", login);
authRouter.get("/logout", logout);
authRouter.get("/getUserData",checkAuth,getUserData)