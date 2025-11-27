import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Emp.css";

const EmployerDashboard = () => {
  const navigate = useNavigate();
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [jobExpiry, setJobExpiry] = useState("");
  const [vacancies, setVacancies] = useState("");
  const [jobs, setJobs] = useState(() => JSON.parse(localStorage.getItem("jobs")) || []);
  const [users, setUsers] = useState(() => JSON.parse(localStorage.getItem("users")) || {});
  const [currentUser, setCurrentUser] = useState(localStorage.getItem("currentUser") || "");
  const [role, setRole] = useState(localStorage.getItem("role") || "");
  const [proceededApplicants, setProceededApplicants] = useState({});

  useEffect(() => {
    if (!currentUser || role !== "employer") {
      navigate("/signin");
    }
  }, [currentUser, role, navigate]);

  useEffect(() => {
    const storedProceeded = JSON.parse(localStorage.getItem("proceededApplicants"));
    if (storedProceeded) {
      setProceededApplicants(storedProceeded);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("role");
    setCurrentUser("");
    setRole("");
    navigate("/signin");
  };

  const handlePostJob = () => {
    if (!jobTitle || !jobDescription || !jobExpiry || !vacancies) {
      alert("Please fill in all fields");
      return;
    }

    const newJob = {
      id: Date.now(),
      title: jobTitle,
      description: jobDescription,
      expiry: jobExpiry,
      vacancies: parseInt(vacancies),
      applicants: [],
    };

    const updatedJobs = [...jobs, newJob];
    setJobs(updatedJobs);
    localStorage.setItem("jobs", JSON.stringify(updatedJobs));
    window.dispatchEvent(new Event("storage"));

    setJobTitle("");
    setJobDescription("");
    setJobExpiry("");
    setVacancies("");
  };

  const handleProceedInterview = (jobId, applicant) => {
    alert(`Proceeding ${applicant} for interview...`);
    const key = jobId + "-" + applicant;
    const newState = {
      ...proceededApplicants,
      [key]: true
    };
    setProceededApplicants(newState);
    localStorage.setItem("proceededApplicants", JSON.stringify(newState));
  };

  const handleDeleteJob = (jobId) => {
    const updatedJobs = jobs.filter((job) => job.id !== jobId);
    setJobs(updatedJobs);
    localStorage.setItem("jobs", JSON.stringify(updatedJobs));
  };

  const isJobExpired = (expiryDate) => {
    const today = new Date().toISOString().split("T")[0];
    return expiryDate < today;
  };

  const getUnproceededApplicants = (job) => {
    const unproceededApplicants = job.applicants.filter(applicant => {
      const key = job.id + "-" + applicant;
      return !proceededApplicants[key];
    });

    return unproceededApplicants.slice(0, job.vacancies);
  };

  return (
    <div id="container">
      <div id="header">
        <img className="logo" src="/logo.png" alt="Logo" />
        <div className="logotext">
          <span>Job Recruitment</span> Portal
        </div>

        <div className="header-links">
          {currentUser && <a href="/" className="header-link" onClick={handleLogout}>Logout</a>}
        </div>

        {currentUser && <div className="account-info">Welcome, <strong>{currentUser}</strong></div>}
      </div>

      <div id="content">
        <div className="dashboard-container">
          <h2>Post a Job</h2>
          <input
            type="text"
            placeholder="Job Title"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            className="input-field"
          />
          <textarea
            placeholder="Job Description"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="input-field"
          ></textarea>
          <input
            type="date"
            placeholder="Job Expiry Date"
            value={jobExpiry}
            onChange={(e) => setJobExpiry(e.target.value)}
            className="input-field"
          />
          <input
            type="number"
            placeholder="Number of Vacancies"
            value={vacancies}
            onChange={(e) => setVacancies(e.target.value)}
            className="input-field"
            min="1"
          />
          <button onClick={handlePostJob} className="post-button">Post Job</button>
          <br /><br /><br /><hr /><br /><br />
          <h3>Posted Jobs</h3>
          <ul className="job-list">
            {jobs
              .filter(job => !isJobExpired(job.expiry))
              .map((job, index) => {
                const isFilled = job.applicants.length >= job.vacancies;
                const unproceededApplicants = getUnproceededApplicants(job);
                return (
                  <li key={index} className="job-item">
                    <strong>{job.title}</strong>
                    <p>{job.description}</p>
                    <p><strong>Vacancies:</strong> {job.vacancies}</p>
                    <p><strong>Expires on:</strong> {job.expiry}</p>

                    <button className="post-button" onClick={() => handleDeleteJob(job.id)}>Delete Job</button>

                    <br /><br />
                    <h4>Applicants:</h4>
                    <ul className="applicant-list">
                      {unproceededApplicants.length > 0 ? (
                        unproceededApplicants.map((applicant, i) => {
                          const key = job.id + "-" + applicant;
                          const isProceeded = proceededApplicants[key];
                          return (
                            <li key={i} className="applicant-item">
                              {applicant}
                              <button
                                className="interview-button"
                                onClick={() => handleProceedInterview(job.id, applicant)}
                                disabled={isProceeded}
                              >
                                {isProceeded ? "Proceeded" : "Proceed for Interview"}
                              </button>
                            </li>
                          );
                        })
                      ) : (
                        <li>No applicants left for interview</li>
                      )}
                    </ul>
                  </li>
                );
              })}
          </ul>
        </div>
      </div>

      <div id="footer">
        <div className="footertext">Copyright @ 2025, All rights reserved</div>
        <div className="social-icons">
          <img className="socialmediaicons" src="/facebook.png" alt="Facebook" />
          <img className="socialmediaicons" src="/twitter.png" alt="Twitter" />
          <img className="socialmediaicons" src="/linkedin.png" alt="LinkedIn" />
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboard;
