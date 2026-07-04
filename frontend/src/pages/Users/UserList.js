import { useEffect, useState } from "react";
import API from "../../services/api"

export default function UserList() {
    const [users, setUsers] = useState([])

    const token = localStorage.getItem("token") || sessionStorage.getItem("token")

    const fetchUsers = () => {
        API.get("/UserManagement/User/GetList", {
            headers: {Authorization: token }
        }).then(res => setUsers(res.data))
    }
    
    useEffect(fetchUsers, [])

    const deleteUser = async (id) => {
        await API.delete(`/UserManagement/User/Delete/${id}`, {
            headers: { Authorization: token } 
        })
        fetchUsers()
    }

    return (
        <div>
            <h2>Users</h2>

            <button onClick={() => window.location.href="/Users/Create"}>Add User</button>

            <table border="1">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map(u => {
                        <tr key={u._id}>
                            <td>{u.firstName} {u.lastName}</td>
                            <td>{u.email}</td>
                            <td>
                                <button onClick={() =>
                                window.location.href=`/Users/Edit/${u._id}`}>Edit</button>

                                <button onClick={() => deleteUser(u._id)}>Delete</button>
                            </td>
                        </tr>
                    })}
                </tbody>
            </table>
        </div>
    )
}