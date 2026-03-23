import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./CreateResume.css";

function CreateResume({ resumeType }) {
  const navigate = useNavigate();

  // State for all fields
  const [personalInfo, setPersonalInfo] = useState({
    name: "",
    email: "",
    jobTitle: "",
    phone: "",
    location: "",
    linkedinUrl: "",
    githubUrl: "",
    portfolioUrl: "",
    summary: "",
  });

  const [technicalSkills, setTechnicalSkills] = useState([]);
  const [currentTechSkill, setCurrentTechSkill] = useState("");

  const [softSkills, setSoftSkills] = useState([]);
  const [currentSoftSkill, setCurrentSoftSkill] = useState("");

  const [languages, setLanguages] = useState([]);
  const [currentLanguage, setCurrentLanguage] = useState("");

  const [education, setEducation] = useState([
    { institution: "", degree: "", fieldOfStudy: "", year: "", gpa: "" },
  ]);

  const [projects, setProjects] = useState([
    { title: "", description: "", technologies: "", link: "" },
  ]);

  const [experience, setExperience] = useState([
    { company: "", role: "", duration: "", description: "" },
  ]);

  const [certifications, setCertifications] = useState([
    { name: "", organization: "", year: "" },
  ]);

  const [achievements, setAchievements] = useState([
    { title: "", description: "" },
  ]);

  // Handlers
  const handlePersonalInfoChange = (e) => {
    const { name, value } = e.target;
    setPersonalInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddItem = (setter, value, field) => {
    if (value.trim()) {
      setter((prev) => [...prev, value.trim()]);
    }
  };

  const handleRemoveItem = (setter, index) => {
    setter((prev) => prev.filter((_, i) => i !== index));
  };

  const handleDynamicChange = (setter, state, index, e) => {
    const { name, value } = e.target;
    const newState = [...state];
    newState[index][name] = value;
    setter(newState);
  };

  const addDynamicSection = (setter, state, emptyObj) => {
    setter([...state, emptyObj]);
  };

  const removeDynamicSection = (setter, state, index) => {
    setter(state.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Process projects technologies string into array
    const processedProjects = projects.map(p => ({
      ...p,
      technologies: p.technologies ? p.technologies.split(',').map(t => t.trim()) : []
    }));

    const resumeData = {
      resumeType,
      fullName: personalInfo.name,
      email: personalInfo.email,
      jobTitle: personalInfo.jobTitle,
      phone: personalInfo.phone,
      location: personalInfo.location,
      linkedinUrl: personalInfo.linkedinUrl,
      githubUrl: personalInfo.githubUrl,
      portfolioUrl: personalInfo.portfolioUrl,
      summary: personalInfo.summary,
      technicalSkills,
      softSkills,
      languages,
      education,
      experience,
      projects: processedProjects,
      certifications,
      achievements
    };

    try {
      console.log("Tech Skills:", technicalSkills);
      console.log("Soft Skills:", softSkills);
      console.log("Languages:", languages);
      await axios.post('http://localhost:5000/api/resume', resumeData);
      navigate("/resume");
    } catch (error) {
      console.error("Error creating resume:", error);
      alert("Failed to save resume. Please check console.");
    }
  };

  return (
    <div className="page-wrapper">
      <div className="resume-builder-container">
        <header className="builder-header">
          <h1>Professional Resume Builder 📄</h1>
          <p>Create a standout resume in minutes. Fill in the sections below.</p>
        </header>

        <form onSubmit={handleSubmit} className="builder-form">
          {/* Personal Details */}
          <section className="form-card">
            <h3 className="section-header">Personal Details</h3>
            <div className="grid-2-col">
              <div className="form-group">
                <label>Full Name *</label>
                <input type="text" name="name" className="form-control" value={personalInfo.name} onChange={handlePersonalInfoChange} required placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" name="email" className="form-control" value={personalInfo.email} onChange={handlePersonalInfoChange} required placeholder="john@example.com" />
              </div>
              <div className="form-group">
                <label>Job Title</label>
                <input type="text" name="jobTitle" className="form-control" value={personalInfo.jobTitle} onChange={handlePersonalInfoChange} placeholder="Full Stack Developer" />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input type="tel" name="phone" className="form-control" value={personalInfo.phone} onChange={handlePersonalInfoChange} placeholder="+1 234 567 890" />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input type="text" name="location" className="form-control" value={personalInfo.location} onChange={handlePersonalInfoChange} placeholder="New York, USA" />
              </div>
              <div className="form-group">
                <label>LinkedIn URL</label>
                <input type="url" name="linkedinUrl" className="form-control" value={personalInfo.linkedinUrl} onChange={handlePersonalInfoChange} placeholder="https://linkedin.com/in/johndoe" />
              </div>
              <div className="form-group">
                <label>GitHub URL</label>
                <input type="url" name="githubUrl" className="form-control" value={personalInfo.githubUrl} onChange={handlePersonalInfoChange} placeholder="https://github.com/johndoe" />
              </div>
              <div className="form-group">
                <label>Portfolio URL</label>
                <input type="url" name="portfolioUrl" className="form-control" value={personalInfo.portfolioUrl} onChange={handlePersonalInfoChange} placeholder="https://johndoe.dev" />
              </div>
            </div>
            <div className="form-group full-width">
              <label>Professional Summary</label>
              <textarea name="summary" className="form-control" value={personalInfo.summary} onChange={handlePersonalInfoChange} placeholder="Briefly describe your career goals and achievements..." rows="4" />
            </div>
          </section>

          {/* Skills & Languages */}
          <section className="form-card">
            <h3 className="section-header">Skills & Languages</h3>

            <div className="skill-input-section">
              <label>Technical Skills</label>
              <div className="inline-input-group">
                <input type="text" value={currentTechSkill} onChange={(e) => setCurrentTechSkill(e.target.value)} placeholder="React, Node.js, AWS..." />
                <button type="button" onClick={() => { handleAddItem(setTechnicalSkills, currentTechSkill); setCurrentTechSkill(""); }}>Add</button>
              </div>
              <div className="tags-container">
                {technicalSkills.map((s, i) => <span key={i} className="tag tech-tag">{s} <button type="button" onClick={() => handleRemoveItem(setTechnicalSkills, i)}>×</button></span>)}
              </div>
            </div>

            <div className="skill-input-section">
              <label>Soft Skills</label>
              <div className="inline-input-group">
                <input type="text" value={currentSoftSkill} onChange={(e) => setCurrentSoftSkill(e.target.value)} placeholder="Leadership, Communication..." />
                <button type="button" onClick={() => { handleAddItem(setSoftSkills, currentSoftSkill); setCurrentSoftSkill(""); }}>Add</button>
              </div>
              <div className="tags-container">
                {softSkills.map((s, i) => <span key={i} className="tag soft-tag">{s} <button type="button" onClick={() => handleRemoveItem(setSoftSkills, i)}>×</button></span>)}
              </div>
            </div>

            <div className="skill-input-section">
              <label>Languages</label>
              <div className="inline-input-group">
                <input type="text" value={currentLanguage} onChange={(e) => setCurrentLanguage(e.target.value)} placeholder="English, Spanish..." />
                <button type="button" onClick={() => { handleAddItem(setLanguages, currentLanguage); setCurrentLanguage(""); }}>Add</button>
              </div>
              <div className="tags-container">
                {languages.map((s, i) => <span key={i} className="tag lang-tag">{s} <button type="button" onClick={() => handleRemoveItem(setLanguages, i)}>×</button></span>)}
              </div>
            </div>
          </section>

          {/* Education */}
          <section className="form-card">
            <h3 className="section-header">Education</h3>
            {education.map((edu, index) => (
              <div key={index} className="dynamic-entry">
                <div className="entry-header">
                  <h4>Entry #{index + 1}</h4>
                  {education.length > 1 && <button type="button" className="remove-link" onClick={() => removeDynamicSection(setEducation, education, index)}>Remove</button>}
                </div>
                <div className="grid-2-col">
                  <div className="form-group">
                    <label>Institution</label>
                    <input type="text" name="institution" className="form-control" value={edu.institution} onChange={(e) => handleDynamicChange(setEducation, education, index, e)} />
                  </div>
                  <div className="form-group">
                    <label>Degree</label>
                    <input type="text" name="degree" className="form-control" value={edu.degree} onChange={(e) => handleDynamicChange(setEducation, education, index, e)} />
                  </div>
                  <div className="form-group">
                    <label>Field of Study</label>
                    <input type="text" name="fieldOfStudy" className="form-control" value={edu.fieldOfStudy} onChange={(e) => handleDynamicChange(setEducation, education, index, e)} />
                  </div>
                  <div className="form-group">
                    <label>Year</label>
                    <input type="text" name="year" className="form-control" value={edu.year} onChange={(e) => handleDynamicChange(setEducation, education, index, e)} />
                  </div>
                  <div className="form-group">
                    <label>GPA / Percentage</label>
                    <input type="text" name="gpa" className="form-control" value={edu.gpa} onChange={(e) => handleDynamicChange(setEducation, education, index, e)} />
                  </div>
                </div>
              </div>
            ))}
            <button type="button" className="btn-add" onClick={() => addDynamicSection(setEducation, education, { institution: "", degree: "", fieldOfStudy: "", year: "", gpa: "" })}>+ Add Education</button>
          </section>

          {/* Work Experience */}
          {resumeType === "experienced" && (
            <section className="form-card">
              <h3 className="section-header">Work Experience</h3>
              {experience.map((exp, index) => (
                <div key={index} className="dynamic-entry">
                  <div className="entry-header">
                    <h4>Entry #{index + 1}</h4>
                    {experience.length > 1 && <button type="button" className="remove-link" onClick={() => removeDynamicSection(setExperience, experience, index)}>Remove</button>}
                  </div>
                  <div className="grid-2-col">
                    <div className="form-group">
                      <label>Company Name</label>
                      <input type="text" name="company" className="form-control" value={exp.company} onChange={(e) => handleDynamicChange(setExperience, experience, index, e)} />
                    </div>
                    <div className="form-group">
                      <label>Role / Position</label>
                      <input type="text" name="role" className="form-control" value={exp.role} onChange={(e) => handleDynamicChange(setExperience, experience, index, e)} />
                    </div>
                    <div className="form-group">
                      <label>Duration</label>
                      <input type="text" name="duration" className="form-control" value={exp.duration} onChange={(e) => handleDynamicChange(setExperience, experience, index, e)} />
                    </div>
                  </div>
                  <div className="form-group full-width">
                    <label>Key Responsibilities</label>
                    <textarea name="description" className="form-control" value={exp.description} onChange={(e) => handleDynamicChange(setExperience, experience, index, e)} rows="3" />
                  </div>
                </div>
              ))}
              <button type="button" className="btn-add" onClick={() => addDynamicSection(setExperience, experience, { company: "", role: "", duration: "", description: "" })}>+ Add Experience</button>
            </section>
          )}

          {/* Projects */}
          <section className="form-card">
            <h3 className="section-header">Projects</h3>
            {projects.map((proj, index) => (
              <div key={index} className="dynamic-entry">
                <div className="entry-header">
                  <h4>Entry #{index + 1}</h4>
                  {projects.length > 1 && <button type="button" className="remove-link" onClick={() => removeDynamicSection(setProjects, projects, index)}>Remove</button>}
                </div>
                <div className="grid-2-col">
                  <div className="form-group">
                    <label>Project Title</label>
                    <input type="text" name="title" className="form-control" value={proj.title} onChange={(e) => handleDynamicChange(setProjects, projects, index, e)} />
                  </div>
                  <div className="form-group">
                    <label>Project Link</label>
                    <input type="url" name="link" className="form-control" value={proj.link} onChange={(e) => handleDynamicChange(setProjects, projects, index, e)} placeholder="GitHub or Demo URL" />
                  </div>
                  <div className="form-group full-width">
                    <label>Technologies Used (comma separated)</label>
                    <input type="text" name="technologies" className="form-control" value={proj.technologies} onChange={(e) => handleDynamicChange(setProjects, projects, index, e)} placeholder="React, Express, MongoDB..." />
                  </div>
                </div>
                <div className="form-group full-width">
                  <label>Description</label>
                  <textarea name="description" className="form-control" value={proj.description} onChange={(e) => handleDynamicChange(setProjects, projects, index, e)} rows="3" />
                </div>
              </div>
            ))}
            <button type="button" className="btn-add" onClick={() => addDynamicSection(setProjects, projects, { title: "", description: "", technologies: "", link: "" })}>+ Add Project</button>
          </section>

          {/* Additional Sections */}
          <section className="form-card">
            <h3 className="section-header">Certifications & Achievements</h3>

            <div className="sub-section">
              <label>Certifications</label>
              {certifications.map((cert, index) => (
                <div key={index} className="inline-grid-3">
                  <input type="text" name="name" placeholder="Name" value={cert.name} onChange={(e) => handleDynamicChange(setCertifications, certifications, index, e)} />
                  <input type="text" name="organization" placeholder="Organization" value={cert.organization} onChange={(e) => handleDynamicChange(setCertifications, certifications, index, e)} />
                  <div className="with-remove">
                    <input type="text" name="year" placeholder="Year" value={cert.year} onChange={(e) => handleDynamicChange(setCertifications, certifications, index, e)} />
                    {certifications.length > 1 && <button type="button" onClick={() => removeDynamicSection(setCertifications, certifications, index)}>×</button>}
                  </div>
                </div>
              ))}
              <button type="button" className="small-add-btn" onClick={() => addDynamicSection(setCertifications, certifications, { name: "", organization: "", year: "" })}>+ Add Certification</button>
            </div>

            <div className="sub-section">
              <label>Achievements / Awards</label>
              {achievements.map((ach, index) => (
                <div key={index} className="dynamic-entry-small">
                  <input type="text" name="title" placeholder="Achievement Title" value={ach.title} onChange={(e) => handleDynamicChange(setAchievements, achievements, index, e)} />
                  <div className="with-remove">
                    <textarea name="description" placeholder="Short description..." value={ach.description} onChange={(e) => handleDynamicChange(setAchievements, achievements, index, e)} rows="2" />
                    {achievements.length > 1 && <button type="button" onClick={() => removeDynamicSection(setAchievements, achievements, index)}>×</button>}
                  </div>
                </div>
              ))}
              <button type="button" className="small-add-btn" onClick={() => addDynamicSection(setAchievements, achievements, { title: "", description: "" })}>+ Add Achievement</button>
            </div>
          </section>

          <div className="form-footer">
            <button type="submit" className="btn-submit">Generate Professional Resume</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateResume;
