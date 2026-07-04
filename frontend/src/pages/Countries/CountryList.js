import { useEffect, useState } from "react";
import API from "../../services/api";

export default function CountryList() {
    const [data, setData] = useState([])

    const fetch = () => {
        API.get("/CityManagement/Country/GetList")
        .then(res => setData(res.data))
    }

    useEffect(fetch, [])

    return (
        <div>
            <h2>Countries</h2>

            <button onClick={() => window.location.href="/Countries/Create"}>Add</button>

            <ul>
                {data.map(c => (
                    <li key={c._id}>{c.name}</li>
                ))}
            </ul>
        </div>
    )
}