import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="app-shell">
      <div className="page-container">
        <div className="topbar">
          <div className="brand">Book My Bus LK</div>

          <div className="nav-links">
            <Link className="nav-link" to="/booking">
              Book Seat
            </Link>
            <Link className="nav-link" to="/admin-login">
              Admin Login
            </Link>
          </div>
        </div>

        <section className="hero">
          <div className="hero-grid">
            <div>
              <h1>Fast, simple and modern bus seat booking</h1>
              <p>
                Select your route, choose a travel date, pick your preferred
                seat, and confirm your booking easily.
              </p>

              <div className="hero-actions">
                <Link to="/booking" className="btn btn-primary">
                  Start Booking
                </Link>
              </div>
            </div>

            <div className="hero-card">
              <h3 style={{ marginTop: 0 }}>Why choose Book My Bus LK?</h3>
              <ul className="hero-list">
                <li>Easy route and date selection</li>
                <li>Clear seat availability view</li>
                <li>Fast booking confirmation</li>
                <li>Reliably managed schedules</li>
              </ul>
            </div>
          </div>
        </section>

       
      </div>

      <footer className="site-footer">
        <div className="footer-container">
          <div>
            <h3>Book My Bus</h3>
            <p className="footer-text">
              Bus booking is made easy, reliable and hassle-free with
              bookmybus.lk.
            </p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <p>
              <Link to="/" className="footer-link">
                Home
              </Link>
            </p>
            <p>
              <Link to="/booking" className="footer-link">
                Book Seat
              </Link>
            </p>
            <p>
              <Link to="/admin-login" className="footer-link">
                Admin Login
              </Link>
            </p>
          </div>

          <div>
            <h3>Contact</h3>
            <p className="footer-text">Phone: +94 71 234 5678</p>
            <p className="footer-text">Email: support@bookmybus.lk</p>
            <p className="footer-text">Address: Colombo, Sri Lanka</p>
          </div>

          <div>
            <h3>Follow Us</h3>
            <p>
              <a href="#" className="footer-link">
                Facebook
              </a>
            </p>
            <p>
              <a href="#" className="footer-link">
                Instagram
              </a>
            </p>
            <p>
              <a href="#" className="footer-link">
                TikTok
              </a>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Book My Bus LK
        </div>
      </footer>
    </div>
  );
}

export default HomePage;