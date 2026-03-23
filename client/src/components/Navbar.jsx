import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar({ isAuthenticated, setIsAuthenticated, resumeType }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsAuthenticated(false);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-links">
        {isAuthenticated ? (
          <>
            <Link
              to="/"
              className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
            >
              Home
            </Link>
            {resumeType && (
              <>
                <Link
                  to="/create"
                  className={`nav-link nav-cta`}
                >
                  Create Resume
                </Link>
                <Link
                  to="/resume"
                  className={`nav-link ${location.pathname === "/resume" ? "active" : ""}`}
                >
                  View Resume
                </Link>
              </>
            )}
            <button
              onClick={handleLogout}
              className="nav-link"
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem' }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className={`nav-link ${location.pathname === "/login" ? "active" : ""}`}
            >
              Login
            </Link>
            <Link
              to="/signup"
              className={`nav-link ${location.pathname === "/signup" ? "active" : ""}`}
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
