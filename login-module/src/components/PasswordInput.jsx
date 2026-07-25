import {useState, useEffect} from 'react';

export default function PasswordInput({ placeholder, value, onChange, error, label,name }) {
    const [isVisible, setIsVisible] = useState(false);

    const toggleVisibility = () => {
        setIsVisible(!isVisible);
    };

    return (
        <div className="input-container">
            {label && <label className="input-label">{label}</label>}
            <div className="password-input-wrapper">
                <input
                    id = {name}
                    name = {name}
                    type={isVisible ? "text" : "password"}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    className={error ? "input-error" : "input"}
                />
                <button type="button" onClick={toggleVisibility} className="password-toggle">
                    {isVisible ? "Hide" : "Show"}
                </button>
            </div>
            {error && <span className="input-error-message">{error}</span>}
        </div>
    );
}
    