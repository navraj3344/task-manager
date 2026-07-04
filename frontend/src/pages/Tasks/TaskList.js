import { useEffect, useState } from "react";
import API from "../../services/api";

export default function TaskList() {
    const [tasks, SetTask] = useState([])
    const [view, setView] = useState("list")

    const token = localStorage.getItem("token") || sessionStorage.getItem("token")

    const fetchTasks = () => {
        API.get("/TaskManagement/Task/GetList", {
            headers: { Authorization: token }
        }).then(res => SetTask(res.data))
    }

    useEffect(() => {
        fetchTasks()
    }, [])

    const getDueStatus = (data) => {
        if(!data) return ""

        const d = new Date(data)
        const today = new Date()

        const diff = Math.ceil((d - today) / (1000 *60 * 60 *24))

        if(diff < 0) return "overdue"
        if(diff === 0) return "Today"
        if(diff === 1) return "Tomorrow"

        return `Due ${d.toLocaleDateString()}`
    }

    return (
        <div>
            <h2>Tasks</h2>

            <button onClick={ () => setView("list")}>List</button>
            <button onClick={ () => setView("card")}>Card</button>

            <button onClick={ () => window.location.href="/Task/Create"}>Add Task</button>

            {view === "list" ? (
                <table border="1">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Assigned</th>
                            <th>Due</th>
                            <th>Status</th>
                            <th>Priority</th>
                            <th>Done</th>
                        </tr>
                    </thead>
                    
                    <tbody>
                        {tasks.map(t => (
                            <tr key={t._id}>
                                <td>{t.name}</td>
                                <td>
                                    {t.assignedTo.map(u => `${u.firstName} ${u.lastName}`).join(", ")}
                                </td>
                                <td>{t.dueDate?.slice(0,10)}</td>
                                <td>{getDueStatus(t.dueDate)}</td>
                                <td>{ ["Low", "Medium", "High"] [t.priority]}</td>
                                <td>{t.completed ? "YES" : "NO"}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) :  (
                <div>
                    {tasks.map(t => (
                        <div key={t._id} style={{
                            border: "1px solid gray", margin: 10, padding: 10
                        }}>
                            <h3>{t.name}</h3>
                            <p>{t.description}</p>
                            <p><b>Priority:</b> {["Low", "Medium", "High"] [t.priority]}</p>
                            <p><b>Due:</b> {getDueStatus(t.dueDate)}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}