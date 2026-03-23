import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="home-title">Resume Builder 🚀</h1>
        <p className="home-description">
          Create professional resumes in minutes with our easy-to-use builder.
          Stand out from the crowd and land your dream job!
        </p>
        <Link to="/create" className="cta-button">
          Create Your Resume
        </Link>
      </div>
    </div>
  );
}

export default Home;
