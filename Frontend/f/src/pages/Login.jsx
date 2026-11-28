import { useState } from "react";
import { loginData } from "../api/Api";
import { useNavigate } from "react-router-dom";;
import { useContext } from "react";
import { dataContext } from "../contex/UserContex";
export const Login = () => {
    const { setnewdata } = useContext(dataContext)
    
const navigate = useNavigate();
      const [formData, setFormData] = useState({
                email: "",
                password: ""
            })

           const handleLogin = async (e) => {
                e.preventDefault();

                try {
                    const res = await loginData(formData);
                    console.log(res.data);
                    setnewdata(res.data)
                    navigate('/');
                } catch (error) {
                    const message =
                        error?.response?.data?.message ||
                        error?.message ||
                        "Login failed";

                    console.log("Login error:", error);
                    alert(message);
                }
            }
            return (
                <div className="signup">
                    <div className="container">
                        <h1>Login</h1>
                        <form onSubmit={handleLogin}>
      
                            <input type="email" placeholder='Email' value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                            <input type="password" placeholder='Password' value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />
        
                            <button type="submit" className="submit-btn">Login</button>
                        </form>
                          <p className="login-redirect">Create New Acoount ? <span onClick={() => navigate('/signup')}>SignUp</span></p>
                    </div>
                    
                </div>
            )
}
