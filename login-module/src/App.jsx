import {AuthProvider} from "./context/AuthContext";
import {useAuth} from "./hooks/useAuth";
import Login from "./pages/Login";
import "./styles/global.css";

function AppContent() {
    const { isAuthenticated,user,logout } = useAuth();
    if (isAuthenticated) {
        return (
            <div className="login-page">
                <div className="login-card">
                    <h1>Welcome, {user.username}!</h1>
                    <button className="logout-button" onClick={logout}>
                        Logout
                    </button>
                </div>
            </div>
        );
    }
    return <Login />;
}

export default function App() {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
}
