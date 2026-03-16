import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Bus Seat Booking System</h1>
      <p>Welcome to the application</p>

      <div style={{ marginTop: "20px" }}>
        <Link to="/booking" style={{ marginRight: "20px" }}>
          Go to Booking
        </Link>

        <Link to="/admin">Go to Admin</Link>
      </div>
    </div>
  );
}

export default HomePage;