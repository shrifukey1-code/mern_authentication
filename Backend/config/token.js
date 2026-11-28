import jwt from 'jsonwebtoken';

export const tokenGenerate  = (id) => {
    let token = jwt.sign({id}, process.env.JWT_SECRET, {
        expiresIn: "7d"
    })
    return token;
}
