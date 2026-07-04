export default function Input({ label, error, ...props }) {
    return (
        <div style={{ marginBottom: 10 }}>
            <label>{label}</label>
            <br/>
            <input { ...props} />
            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    )
}