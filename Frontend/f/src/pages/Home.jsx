import { userData } from "../api/Api"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import "./home.css"

export const Home = () => {
    const navigate = useNavigate()
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const fetchData = async () => {
        try {
            setLoading(true)
            const res = await userData()
            setData(res.data)
            console.log("User data:", res.data)
        } catch (err) {
            console.log("Error:", err.response?.data?.message || err.message)
            setError(err.response?.data?.message || "Failed to fetch user data")
            setTimeout(() => navigate('/login'), 2000)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    if (loading) return <div style={{padding: "20px"}}>Loading user data...</div>
    if (error) return <div style={{padding: "20px", color: "red"}}>Error: {error}</div>
    if (!data) return <div style={{padding: "20px"}}>No user data found</div>

    return (
        <div className="home">
            <div className="container">
                <h1>Welcome, {data?.firstName}!</h1>
                <div className="user-info">
                    <p><strong>Name:</strong> {data?.firstName} {data?.lastName}</p>
                    <p><strong>Username:</strong> {data?.userName}</p>
                    <p><strong>Email:</strong> {data?.email}</p>
                    {data?.profileImage && (
                        <div>
                            <strong>Profile Image:</strong>
                            <p><img src={data.profileImage} alt="Profile" style={{maxWidth: "200px", borderRadius: "10px"}} /></p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
