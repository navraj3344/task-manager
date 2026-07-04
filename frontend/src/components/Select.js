export default function Select({ label, options = [], error, ...props}) {
    return (
        <div style={{ marginBottom: 10}}>
            <label>{label}</label>
            <br/>
            <select value={props.value || ""} onChange={props.onChange} disabled={!options.length && label !== "Country"}>
                <option value="">Select {label}</option>
                {options.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                ))}
            </select>
            {error && <p style={{ color: "red"}}>{error}</p>}
        </div>
    )
}