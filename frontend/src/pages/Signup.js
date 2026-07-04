import { useEffect, useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

import Input from "../components/Input";
import Select from "../components/Select";
import { validateEmail, validatePassword, required } from "../utils/validators";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

export default function Signup() {
    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        address: "",
        zip: "",
        password: "",
        confirmPassword: "",
        country: "",
        state: "",
        city: ""
    });

    const [error, setErrors] = useState({});

    const [countryList, setCountryList] = useState([]);
    const [stateList, setStateList] = useState([]);
    const [cityList, setCityList] = useState([]);

    const navigate = useNavigate();

    // ---------------- FETCH COUNTRIES ----------------
    useEffect(() => {
        API.get("/CityManagement/Country/GetList")
            .then(res => {
                const mapped = res.data.map(c => ({
                    value: String(c.countryId),   // no String()
                    label: c.countryName
                }));
                setCountryList(mapped);
            })
            .catch(() => toast.error("Failed to load countries"));
    }, []);

    // ---------------- FETCH STATES ----------------
    const handleCountry = (id) => {
        setForm(prev => ({
            ...prev,
            country: String(id),
            state: "",
            city: ""
        }));

        setStateList([]);
        setCityList([]);

        API.get(`/CityManagement/State/GetByCountry/${id}`)
            .then(res => {
                const mapped = res.data.map(s => ({
                    value: String(s.stateId),
                    label: s.stateName
                }));
                setStateList(mapped);
            })
            .catch(() => toast.error("Failed to load states"));
    };

    // ---------------- FETCH CITIES ----------------
    const handleState = (id) => {
        setForm(prev => ({
            ...prev,
            state: String(id),
            city: ""
        }));

        setCityList([]);

        API.get(`/CityManagement/City/GetByState/${id}`)
            .then(res => {
                const mapped = res.data.map(c => ({
                    value: String(c.cityId),
                    label: c.cityName
                }));
                setCityList(mapped);
            })
            .catch(() => toast.error("Failed to load cities"));
    };

    // ---------------- VALIDATION ----------------
    const validate = () => {
        let e = {};

        e.firstName = required(form.firstName, "First Name");
        e.lastName = required(form.lastName, "Last Name");
        e.email = validateEmail(form.email);
        e.password = validatePassword(form.password);

        if (form.password !== form.confirmPassword) {
            e.confirmPassword = "Passwords do not match";
        }

        if (!form.country) e.country = "Country is required";
        if (!form.state) e.state = "State is required";
        if (!form.city) e.city = "City is required";

        setErrors(e);

        return Object.values(e).every(x => !x);
    };

    // ---------------- SUBMIT ----------------
    const handleSubmit = async () => {
        if (!validate()) return;

        try {
            const { confirmPassword, ...payload } = form;

            await API.post("/UserManagement/Register", payload);

            toast.success("Signup successful");

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (err) {
            toast.error(err.response?.data?.message || "Error");
        }
    };

    return (
        <div className="signup-container">
            <h2>Signup</h2>

            <div className="form-grid">

                <Input
                    label="First Name"
                    onChange={e => setForm({ ...form, firstName: e.target.value })}
                    error={error.firstName}
                    required
                />

                <Input
                    label="Last Name"
                    onChange={e => setForm({ ...form, lastName: e.target.value })}
                    error={error.lastName}
                    required
                />

                <Input
                    label="Email"
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    error={error.email}
                    required
                />

                <Input
                    label="Address"
                    onChange={e => setForm({ ...form, address: e.target.value })}
                    required
                />

                <Select
                    label="Country"
                    options={countryList}
                    value={form.country}
                    onChange={e => handleCountry(e.target.value)}
                    error={error.country}
                    required
                />

                <Select
                    label="State"
                    options={stateList}
                    value={form.state}
                    onChange={e => handleState(e.target.value)}
                    error={error.state}
                    required
                />

                <Select
                    label="City"
                    options={cityList}
                    value={form.city}
                    onChange={e => setForm({ ...form, city: e.target.value })}
                    error={error.city}
                    required
                />

                <Input
                    label="Zip"
                    onChange={e => setForm({ ...form, zip: e.target.value })}
                    required
                />

                <Input
                    label="Password"
                    type="password"
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    error={error.password}
                    required
                />

                <Input
                    label="Confirm Password"
                    type="password"
                    onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                    error={error.confirmPassword}
                    required
                />

            </div>

            <button onClick={handleSubmit}>Signup</button>
        </div>
    );
}























// import { useEffect, useState } from "react";
// import API from "../services/api"
// import { toast } from "react-toastify"

// import Input from "../components/Input";
// import Select from "../components/Select";
// import { validateEmail, validatePassword, required } from "../utils/validators";
// import { useNavigate } from "react-router-dom";
// // import { countries, states, cities } from "../utils/locationData";
// import "./Signup.css"

// export default function Signup() {
//     const [form, setForm] = useState({ country: "", state: "", city: "" })
//     const [error, setErrors] = useState({})
    
//     const[countryList, setCountryList] = useState([])
//     const[stateList, setStateList] = useState([])
//     const[cityList, setCityList] = useState([])

//     const navigate = useNavigate()
    
//     //FETCHING COUNTRIES

//     useEffect( () => {
//         API.get("/CityManagement/Country/GetList")
//         .then(res =>{
//             const mapped = res.data.map(c => ({
//                 value: String(c.countryId),
//                 label: c.countryName
//             }))
//             setCountryList(mapped)
//     })
//         .catch(() => toast.error("Failed to load countries"))
//     }, [])

//     //FETCHING STATES

//     const handleCountry = (id) => {
//         setForm(prev => ({ ...prev, country: String(id), state: "", city: ""}))
//         setStateList([])
//         setCityList([])

//         API.get(`/CityManagement/State/GetByCountry/${id}`)
//         .then(res => {
//             const mapped = res.data.map(s => ({
//                 value: String(s.stateId),
//                 label: s.stateName
//             }))
//             setStateList(mapped)
//         })
//         .catch(() => toast.error("Failed to load states"))
//     }
    
//     //FETCHING CITIES

//     const handleState = (id) => {
//         setForm(prev => ({ ...prev, state: String(id), city: ""}))
//         setCityList([])

//         API.get(`/CityManagement/City/GetByState/${id}`)
//         .then(res => {
//             const mapped = res.data.map(c => ({
//                 value: String(c.cityId),
//                 label: c.cityName
//             }))
//             setCityList(mapped)
//         })
//         // .then(res => setCityList(res.data))
//             .catch(() => toast.error("Failed to load cities"))
//     }

//     const validate = () => {
//         let e = {}

//         e.firstName = required(form.firstName, "first Name")
//         e.lastName = required(form.lastName, "Last Name")
//         e.email = validateEmail(form.email)
//         e.password = validatePassword(form.password)

//         if(form.password !== form.confirmPassword){
//             e.confirmPassword = "passwords do not match"
//         }

//             if(!form.country) e.country = "country is required"
//             if(!form.state) e.state = "state is required"
//             if(!form.city) e.city = "city is required"


//         setErrors(e)
//         return Object.values(e).every(x => !x)
//     }

//     const handleSubmit = async () => {
//         if(!validate()) return

//         try {
//             await API.post("/UserManagement/Register", form)
//             toast.success("Signup successful")

//             setTimeout (() => {
//                 navigate("/login")
//             }, 1500)
//         } catch (err) {
//             toast.error(err.response?.data?.message || "Error")
//         }
//     }

//     return (
//         <div className="signup-container">
//             <h2>Signup</h2>
            
//             <div className="form-grid">
//                 <Input label="First Name" onChange={e => setForm({ ...form, firstName: e.target.value })} error={error.firstName} required />
            
//                 <Input label="Last Name" onChange={e => setForm({ ...form, lastName: e.target.value })} error= {error.lastName} required />

//                 <Input label="Email" onChange={e => setForm ({ ...form, email: e.target.value })} error={error.email} required />

//                 <Input label="Address" onChange={e => setForm({ ...form, address: e.target.value })} required />

//                 <Select label="Country" options={countryList} value={form.country || ""} onChange={e => handleCountry(e.target.value)} error={error.country} required />

//                 <Select label="State" options={stateList} value={form.state || ""} onChange={e => handleState(e.target.value)} error={error.state} required />

//                 <Select label="City" options={cityList} value={form.city || ""} onChange={e => setForm({ ...form, city: e.target.value})} error={error.city} required />

//                 <Input label="zip" onChange={e => setForm({ ...form, zip: e.target.value })} required />

//                 <Input label="password" type="password" onChange={e => setForm({ ...form, password: e.target.value })} error={error.password} required />

//                 <Input label="confirm password" type="password" onChange={e => setForm({ ...form, confirmPassword: e.target.value })} error={error.confirmPassword} required />
//             </div>

//             <button onClick={handleSubmit}>Signup</button>
//         </div>
//     )
// }