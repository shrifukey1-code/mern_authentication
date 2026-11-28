import './signup.css'
import dp from '../assets/dp.png'
import { useState } from 'react'
import { useContext } from 'react'
import { dataContext } from '../contex/UserContex'
import { postData } from '../api/Api'
import { useNavigate } from 'react-router-dom'
import { useRef } from 'react'
export const Signup = () => {
    const { setnewdata } = useContext(dataContext)
    const navigate = useNavigate()

    const [frontendImage, setFrontendImage] = useState(dp)
    const [backendImage, setBackendImage] = useState(null)

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setBackendImage(file);
        

        const image = URL.createObjectURL(file);
        setFrontendImage(image);
    

     }

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        userName: "",
        email: "",
        password: ""
    })

    //im making formdata for uplaoding image//
    const handleSignup = async (e) => {
        e.preventDefault();
        try {
             const UploadFormData = new FormData()
   
    UploadFormData.append("firstName", formData.firstName)
    UploadFormData.append("lastName", formData.lastName)
    UploadFormData.append("userName", formData.userName)
    UploadFormData.append("email", formData.email)
    UploadFormData.append("password", formData.password)

    if (backendImage) {
        UploadFormData.append("image", backendImage)
    }
            const res = await postData(UploadFormData);
            console.log(res.data);
            // Navigate to login page after successful signup
            navigate('/login');
            setnewdata(res.data)
        } catch (error) {
            console.log(error.response.data.message);
            alert(error.response.data.message);
        }

        setFormData({
            firstName: "",
            lastName: "",
            userName: "",
            email: "",
            password: ""
        })
    }

    const file = useRef(null)

    return (
        <div className="signup">
            <div className="container">
                <h1>SignUp</h1>
                <form onSubmit={handleSignup}>
                    <input type="file" hidden ref={file} onChange={handleImageChange} />
                    <div className='image-upload' onClick={() => {file.current.click()}}>
                        <div>
                            <img src={frontendImage} alt="Profile Picture" />
                        </div>
                        <div>upload image </div>
                    </div>
                    <div className='first_last_name'>
                        <input type="text" placeholder='First Name' value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} />
                        <input type="text" placeholder='Last Name' value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} />
                    </div>
                    <input type="text" placeholder='userName' value={formData.userName} onChange={(e) => setFormData({...formData, userName: e.target.value})} />  
                    <input type="email" placeholder='Email' value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                    <input type="password" placeholder='Password' value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />

                    <button type="submit" className="submit-btn">Create Account</button>
                </form>
              <p className="login-redirect">Already have an Account ? <span onClick={() => navigate('/login')}>Login</span></p>
            </div>

            
            
        </div>
    )
}
