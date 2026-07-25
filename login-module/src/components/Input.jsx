

export default function Input({ type="text", placeholder, value, onChange, error, label,name }) {
    return (
        <div className="input-container">
            {label && <label className="input-label">{label}</label>}
            <input
                id = {name}
                name = {name}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className={error ? "input-error" : "input"}
            />
            {error && <span className="input-error-message">{error}</span>}
        </div>
    );
}