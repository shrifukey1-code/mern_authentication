import multer from 'multer';
import path from 'path';

export const storage = multer.diskStorage({
    //means me image ko konse folder me save krra hu /
    destination: (req, file, cb) => {
        cb(null,"./public");
    },
    filename: (req, file, cb) => {
        //means jo file aayi hai uska naam ky rakhna hai/
        cb(null,file.originalname);
    }
})

export const upload= multer({
    storage:storage,
})
