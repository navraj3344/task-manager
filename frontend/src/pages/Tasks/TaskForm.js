import { useEffect, useState } from "react";
import API from "../../services/api";

export default function TaskForm() {
    const [form, setForm] = useState({})
    const [users, setUsers] = useState([])

    const token = localStorage.getItem("token") || sessionStorage.getItem("token")

    useEffect( () => {
        API.get("/UserManagement/User/GetList", {
            headers: { Authorization: token }
        }).then(res => setUsers(res.data))
    }, [token])

    const save = async () => {
        try {
            await API.post("/TaskManagement/Task/Insert", form, {
            headers: { Authorization: token }
        })
        window.location.href = "/Tasks"
        } catch (err) {
            console.error(err)
        }
    }

    return (
        <div>
            <h2>Create Task</h2>

            <input placeholder="Task Name" onChange={e => setForm({ ...form, name: e.target.value})} />

            <textarea placeholder="Description" onChange={e => setForm({ ...form, description: e.target.value})} />

            <select multiple onChange={e => {
                const selected = Array.from(e.target.selectedOptions).map(o => o.value)
                setForm({ ...form, assignedTo: selected })
            }}>
                {users.map(u => (
                    <option key={u._id} value={u._id}>{u.firstName} {u.lastName}</option>
                ))}
            </select>

            <input type="date" onChange={e => setForm ({ ...form, dueDate: e.target.value})} />

            <select onChange={e => setForm({ ...form, priority: e.target.value})}>
                <option value="0">Low</option>
                <option value="1">Medium</option>
                <option value="2">High</option>
            </select>

            <button onClick={save}>Save</button>
        </div>
    )
}