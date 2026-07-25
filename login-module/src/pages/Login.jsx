import {useState, useEffect} from 'react';
import imput from "../components/Input";
import passwordInput from "../components/PasswordInput";    
import Button from "../components/Button";
import "../styles/Login.css";
import {validdateLoginForm} from "../utils/validators";
import {loginUser} from "../services/authServices";
import {useAuth} from "../hooks/useAuth";

export default function Login() {
    const {login} = useAuth();
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validdateLoginForm(formData);  

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
        }
        setIsLoading(true);
        try {
            const user  = await loginUser(formData);
            login(user);
        } catch (error) {
            setErrors({ form: error.message });
        } finally {
            setIsLoading(false);
        }       
    };

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleSubmit}>
                <h1 className="login-header">Welcome Back!</h1>
                <h2 className="login-title">Login</h2>
                {errors.form && <div className="form-error">{errors.form}</div>}
                <imput
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}    
                />
                <passwordInput
                    name="password" 
                    placeholder="Enter your password"
                    value={formData.password} 
                    onChange={handleChange}
                    error={errors.password}
                />
                <Button type="submit" isLoading={isLoading}>Login</Button>
            </form>
        </div>
    );
}
                      