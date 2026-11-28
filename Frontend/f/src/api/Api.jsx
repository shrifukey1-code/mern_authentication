import axios from "axios";

export const Api = axios.create({
    baseURL: "http://localhost:8000",
    withCredentials: true
});

export const postData = async (data) => {
    return await Api.post("/signup", data)
}

export const loginData = async (data) => {
    return await Api.post("/login", data)
}

export const userData = async () => {
    return await Api.get("/getUserData")
}



