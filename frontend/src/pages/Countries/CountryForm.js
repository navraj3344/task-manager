import { useState } from "react";
import API from "../../services/api";

export default function CountryForm() {
    const [name, setName] = useState("")

    const save = async () => {
        await API.post("/CityManagement/Country/Insert", { name })
        window.location.href="/Countries"
    }

    return (
        <div>
            <h2>Add Country</h2>

            <input value={name} onChange={e => setName(e.target.value)} />

            <button onClick={save}>Save</button>
        </div>
    )
}