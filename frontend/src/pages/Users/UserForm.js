import { useEffect, useState } from "react";
import API from "../../services/api";
import { useParams } from "react-router-dom";

export default function UserForm() {
    const [form, setForm] = useState({})
    const {id} = useParams()

    const token = localStorage.getItem("token") || sessionStorage.getItem("token")

    useEffect(() => {
        if(id) {
            API.get(`/UserManagement/User/GetModel/${id}`, {
                headers: { Authorization: token }
            }).then(res => setForm(res.data))
        }
    }, [])

    const save = async() => {
        if (id) {
            await API.put("/UserManagement/User/Update",form, {
                headers: { Authorization: token }
            })
        } else {
            await API.post("/UserManagement/User/Insert", form, {
                headers: { Authorization: token}
            })
        }
        window.location.href = "/Users"
    }

    return (
        <div>
            <h2>{ id ? "Edit": "Create"} User</h2>

            <input placeholder="First Name" value={form.firstName || ""} onChange= {e => setForm({ ...form, firstName: e.target.value})} />

            <input placeholder="Email" value={form.email || ""} onChange={e => setForm ({ ...form, email: e.target.value })} />

            <button onClick={save}>Save</button>
        </div>
    )
}