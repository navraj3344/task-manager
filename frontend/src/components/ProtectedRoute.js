import { Children } from "react"
import { Navigate, navigate } from "react-router-dom"

const ProtectedRoute = ({ Children }) => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token")
    
    if(!token) return <Navigate to="/Login" />

    return Children
}

export default ProtectedRoute