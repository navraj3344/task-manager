import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Input from "../components/Input"
import API from "../services/api";
import Select from "../components/Select"
// import { toast } from "react-toastify";



export default function Profile() {
    const [form, setForm] = useState( {} )
    const [changePass, setChangePass] = useState(false)

    const token = localStorage.getItem("token") || sessionStorage.getItem("token")

    useEffect (() => {
        API.get("/UserManagement/CurrentUser/GetModel", {
            headers: { Authorization: token }
        }).then(res => setForm(res.data))
    }, [])

    const handleUpdate = async() => {
        try {
            const res = await API.put ("/UserManagement/CurrentUser/Update", form,
                { headers: {Authorization: token }}
            )

            toast.success("Profile updated")

            if(res.data.logout) {
                toast.info("Please login again")
                localStorage.clear()
                sessionStorage.clear()
                window.location.href = "Login"
            }
        } catch {
            toast.error("Error updating")
        }
    }

    return (
        <div>
            <h2>Profile</h2>

            <Input label = "First Name" value={form.firstName || ""} onChange={e => setForm({ ...form, firstName: e.target.value})} />

            <Input label="Last Name" value={form.lastName || ""} onChange={e => setForm({ ...form, lastName: e.target.value})} />

            <Input label="Email" value={form.email || ""} onChange={e => setForm({ ...form, email: e.target.value})} />

            <label>
                <input type="checkbox" onChange={ () => setChangePass(!changePass)} />Change Password
            </label>

            {changePass && (
                <>
                    <Input label="password" type="password" onChange={e => setForm ({ ...form, password: e.target.value })} />

                    <Input label="Confirm Password" type="password" onChange={e=> setForm({ ...form, confirmPassword: e.target.value})} />
                </>
            )}

            <button onClick={handleUpdate}>Update</button>
        </div>
    )
}