import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import html2pdf from "html2pdf.js";
import "./ViewResume.css";

function ViewResume() {
  const [resumeData, setResumeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const resumeRef = useRef();

  useEffect(() => {
    const fetchLatestResume = async () => {
      try {
        setLoading(true);
        const response = await axios.get("http://localhost:5000/api/resume/latest");
        setResumeData(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching resume:", err);
        setError(err.response?.status === 404 ? "No resume found" : "Failed to fetch resume");
      } finally {
        setLoading(false);
      }
    };

    fetchLatestResume();
  }, []);

  const handleDownload = () => {
    if (!resumeRef.current || !resumeData) return;

    const element = resumeRef.current;
    const opt = {
      margin: 0,

      filename: `${resumeData.fullName.replace(/\s+/g, '_')}_Resume.pdf`,

      image: { type: 'jpeg', quality: 1 },

      html2canvas: {
        scale: 2,
        useCORS: true,
        scrollY: 0,
        letterRendering: true,
        windowHeight: element.offsetHeight,
        height: element.offsetHeight,
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait'
      },
      pagebreak: { mode: 'avoid-all' }
    };

    html2pdf().set(opt).from(element).save();
  };

  if (loading) {
    return (
      <div className="view-resume-page">
        <div className="loading-container">
          <div className="loader"></div>
          <p>Fetching your professional resume...</p>
        </div>
      </div>
    );
  }

  if (error || !resumeData) {
    return (
      <div className="view-resume-page">
        <div className="no-data-message">
          <h2>{error || "No resume data found"} 😕</h2>
          <p>Please create a resume first to see it here.</p>
          <Link to="/create" className="btn btn-primary" style={{ marginTop: "1rem", display: "inline-block" }}>
            Create Resume
          </Link>
        </div>
      </div>
    );
  }

  const {
    fullName, email, phone, jobTitle, location, linkedinUrl, githubUrl, portfolioUrl,
    summary, technicalSkills, softSkills, languages, education, experience, projects,
    certifications, achievements, resumeType
  } = resumeData;

  return (
    <div className="view-resume-page">
      <div className="download-section">
        <button onClick={handleDownload} className="btn btn-download">
          Download PDF 📥
        </button>
      </div>

      <div className="resume-paper" ref={resumeRef}>
        {/* Header */}
        <header className="resume-header">
          <h1 className="resume-name">{fullName}</h1>
          {jobTitle && <h2 className="resume-title">{jobTitle}</h2>}

          <div className="resume-contact-info">
            {email}
            {phone && <> &nbsp;|&nbsp; {phone}</>}
            {location && <> &nbsp;|&nbsp; {location}</>}
          </div>

          <div className="resume-links">
            {linkedinUrl && <a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a>}
            {githubUrl && <>&nbsp; • &nbsp;<a href={githubUrl} target="_blank" rel="noreferrer">GitHub</a></>}
            {portfolioUrl && <>&nbsp; • &nbsp;<a href={portfolioUrl} target="_blank" rel="noreferrer">Portfolio</a></>}
          </div>
        </header>

        {/* Summary */}
        {summary && (
          <section className="resume-section">
            <h3 className="section-title">Professional Summary</h3>
            <div className="section-content">
              <p className="summary-text">{summary}</p>
            </div>
          </section>
        )}

        {/* Experience */}
        {resumeType === "experienced" && experience?.length > 0 && (
          <section className="resume-section">
            <h3 className="section-title">Professional Experience</h3>
            <div className="section-content">
              {experience.map((exp, index) => (
                <div key={index} className="resume-item">
                  <div className="item-header">
                    <span className="item-title">{exp.company}</span>
                    <span className="item-date">{exp.duration}</span>
                  </div>
                  <div className="item-subtitle">{exp.role}</div>
                  <div className="item-description">
                    {exp.description && exp.description.split('\n').filter(line => line.trim()).map((line, i) => (
                      <div key={i} className="bullet-point">{line.trim().startsWith('•') || line.trim().startsWith('-') ? line.trim() : `• ${line.trim()}`}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects?.length > 0 && (
          <section className="resume-section">
            <h3 className="section-title">Key Projects</h3>
            <div className="section-content">
              {projects.map((proj, index) => (
                <div key={index} className="resume-item">
                  <div className="item-header">
                    <span className="item-title">{proj.title}</span>
                    {proj.link && <a href={proj.link} target="_blank" rel="noreferrer" className="item-link">Link</a>}
                  </div>
                  {proj.technologies?.length > 0 && (
                    <div className="item-tech-line">
                      <strong>Technologies:</strong> {proj.technologies.join(', ')}
                    </div>
                  )}
                  <div className="item-description">
                    {proj.description && proj.description.split('\n').filter(line => line.trim()).map((line, i) => (
                      <div key={i} className="bullet-point">{line.trim().startsWith('•') || line.trim().startsWith('-') ? line.trim() : `• ${line.trim()}`}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education?.length > 0 && (
          <section className="resume-section">
            <h3 className="section-title">Education</h3>
            <div className="section-content">
              {education.map((edu, index) => (
                <div key={index} className="resume-item">
                  <div className="item-header">
                    <span className="item-title">{edu.institution}</span>
                    <span className="item-date">{edu.year}</span>
                  </div>
                  <div className="item-subtitle">
                    {edu.degree} {edu.fieldOfStudy ? `in ${edu.fieldOfStudy}` : ''}
                    {edu.gpa && <span className="item-gpa"> (GPA: {edu.gpa})</span>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {(technicalSkills?.length > 0 || softSkills?.length > 0 || languages?.length > 0) && (
          <section className="resume-section">
            <h3 className="section-title">Skills & Languages</h3>
            <div className="section-content">
              {technicalSkills?.length > 0 && (
                <div className="skill-line">
                  <strong>Technical Skills:</strong> {technicalSkills.join(', ')}
                </div>
              )}
              {softSkills?.length > 0 && (
                <div className="skill-line">
                  <strong>Soft Skills:</strong> {softSkills.join(', ')}
                </div>
              )}
              {languages?.length > 0 && (
                <div className="skill-line">
                  <strong>Languages:</strong> {languages.join(', ')}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Certifications & Achievements (Additional Info) */}
        {((certifications?.length > 0 && certifications[0].name) || (achievements?.length > 0 && achievements[0].title)) && (
          <section className="resume-section">
            <h3 className="section-title">Additional Information</h3>
            <div className="section-content">
              {certifications?.length > 0 && certifications[0].name && (
                <div className="info-group">
                  <strong>Certifications:</strong>
                  <ul className="info-list">
                    {certifications.map((cert, i) => (
                      <li key={i}>{cert.name} - {cert.organization} ({cert.year})</li>
                    ))}
                  </ul>
                </div>
              )}
              {achievements?.length > 0 && achievements[0].title && (
                <div className="info-group">
                  <strong>Achievements:</strong>
                  <ul className="info-list">
                    {achievements.map((ach, i) => (
                      <li key={i}>{ach.title}: {ach.description}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default ViewResume;
