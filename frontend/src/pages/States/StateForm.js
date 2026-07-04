import { useEffect, useState } from "react";
import { countries } from "../../utils/locationData";

export default function StateForm() {
    const [Countries, setCountries] = useState([])
    const [form, setForm] = useState({})

    useEffect(() => { 
        API.get("/CityManagement/Country/GetList")
        .then(res => setCountries(res.data))
    }, [])

    const save = async() => {
        await API.post("/CityManagement/State/Insert", form)
        window.location.href = "/States"
    }

    return (
        <div>
            <h2>Add State</h2>

            <select onChange={e => setForm({ ...form, countryId: e.target.value})}>
                <option>Select Country</option>
                {countries.map(c => (
                    <option value={c._id}>{c.name}</option>
                ))}
            </select>

            <input placeholder="State Name" onChange={e => setForm({ ...form, name: e.target.value})} />
            
            <button onClick={save}>Save</button>
        </div>
    )
}