import { useNavigate } from "react-router-dom";
import "./SelectType.css";

function SelectType({ setResumeType }) {
    const navigate = useNavigate();

    const handleSelection = (type) => {
        setResumeType(type);
        navigate("/create");
    };

    return (
        <div className="select-type-page">
            <div className="select-type-container">
                <h2 className="select-type-title">Choose Resume Type 📝</h2>

                <div className="type-cards">
                    <div
                        className="type-card"
                        onClick={() => handleSelection("fresher")}
                    >
                        <div className="card-icon">🎓</div>
                        <h3 className="card-title">Fresher</h3>
                        <p className="card-description">
                            Perfect for students and recent graduates. Highlight your education, skills, and projects.
                        </p>
                    </div>

                    <div
                        className="type-card"
                        onClick={() => handleSelection("experienced")}
                    >
                        <div className="card-icon">💼</div>
                        <h3 className="card-title">Experienced</h3>
                        <p className="card-description">
                            Designed for professionals. Showcase your work history, achievements, and career growth.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SelectType;
