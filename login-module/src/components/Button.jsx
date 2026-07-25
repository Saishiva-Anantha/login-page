import loader from "./Loader";

export default function Button({ children, onClick, isLoading, type="button" }) {
    return (
        <button type= {type} onClick={onClick} disabled={isLoading} className="button">
            {isLoading ? <loader /> : children}
        </button>
    );    
}
