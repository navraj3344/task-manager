import { useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify"
import "./Login.css"

export default function Login() {
    const [data, setData] = useState({
        email: "",
        password: "",
        remember: false
    })

    const handleLogin = async () => {
        try {
            const res = await API.post("/UserManagement/Login", data)

            if(data.remember) {
                localStorage.setItem("token", res.data.token)
            } else {
                sessionStorage.setItem("token", res.data.token)
            }
            toast.success("Login Successful")

            window.location.href = "/"
        } catch (err) {
            if(err.response) {
                const status = err.response.status

                if (status === 404) {
                    toast.info("Account not found. Redirecting to signup...")

                    setTimeout(() => {
                        window.location.href = "/signup"
                    }, 1500)
                } else if (status === 401) {
                    toast.error("Invalid email or password")
                } else {
                    toast.error("Something went wrong. Please try again")
                }
            } else {
                toast.error("Server not reachable")
            }
        }
    }

    return (
        <div className="login-wrapper">

            <div className="login-form">

                <h2>Login</h2>

                <div className="form-grid">

                    <div className="field">
                        <label>Email</label>
                        <input type="email" placeholder="Email" value={data.email} onChange={e => setData({ ...data, email: e.target.value })} />
                        <br></br>
                        <br></br>
                    </div>

                    <div className="field">
                        <label>Password</label>
                        <input type="password" placeholder="password" value={data.password} onChange={e => setData ({ ...data, password: e.target.value })} />
                        <br></br>
                        <br></br>
                    </div>

                    <label>
                        <input type="checkbox" checked={data.remember} onChange={e=> setData ({...data, remember: e.target.checked })} /> {" "}Remember me
                    </label> 
                    <br></br>
                    <br></br>

                </div>

                <button onClick={handleLogin}>Login</button>

            </div>
            
        </div>
    )
}