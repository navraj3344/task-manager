export default function Navbar() {
    const logout = () => {
        localStorage.clear()
        sessionStorage.clear()
        window.location.href="/Login"
    }

    return (
        <div style={ { display: "flex", justifyContent: "space-between" }}>
            <h3>Task Manager</h3>

            <div>
                <button onClick={ () => window.location.href = "/Profile" }>Profile</button>

                <button onClick={ logout}>logout</button>
            </div>
        </div>
    )
}