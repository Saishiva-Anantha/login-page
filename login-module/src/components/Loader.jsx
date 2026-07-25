import "../styles/login.css";
export default function Loader() {
  return (
    <div className="loader-container">
      <div className="loader" role = "status" aria-label="Loading..."></div>
    </div>
  );
}