import React, { Component } from "react";
import { Navigate } from "react-router-dom";
import "./App.css";

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentUser: localStorage.getItem("currentUser") || "",
      role: localStorage.getItem("role") || "",
      redirectToSignin: false,
      redirectToEmp: false,
      jobs: [],
      showJobs: false,
    };
  }

  componentDidMount() {
    if (this.state.role === "employer") {
      this.setState({ redirectToEmp: true });
    }
    this.updateJobs();
    window.addEventListener("storage", this.updateJobs);
  }

  componentWillUnmount() {
    window.removeEventListener("storage", this.updateJobs);
  }

  updateJobs = () => {
    const allJobs = JSON.parse(localStorage.getItem("jobs")) || [];
    this.setState({ jobs: allJobs });
  };

  handleSignInClick = () => {
    this.setState({ redirectToSignin: true });
  };

  handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("role");
    this.setState({ currentUser: "", role: "", jobs: [] });
  };

  handleShowJobs = (e) => {
    e.preventDefault();
    this.setState({ showJobs: true }, () => {
      const jobSection = document.getElementById("jobs");
      if (jobSection) {
        jobSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  };

  applyForJob = (index) => {
    if (!this.state.currentUser) {
      alert("You need to sign in to apply for jobs!");
      return;
    }

    const updatedJobs = [...(JSON.parse(localStorage.getItem("jobs")) || [])];
    const allJobs = this.state.jobs;
    const jobToApply = allJobs[index];

    const actualJobIndex = updatedJobs.findIndex(
      job => job.title === jobToApply.title && job.expiry === jobToApply.expiry
    );

    if (actualJobIndex === -1) return;

    const job = updatedJobs[actualJobIndex];

    if (!job.applicants) {
      job.applicants = [];
    }

    if (!job.applicants.includes(this.state.currentUser)) {
      job.applicants.push(this.state.currentUser);
      localStorage.setItem("jobs", JSON.stringify(updatedJobs));
      window.dispatchEvent(new Event("storage"));

      this.updateJobs();
      alert("Application submitted!");
    }
  };

  render() {
    if (this.state.redirectToSignin) {
      return <Navigate to="/signin" />;
    }

    if (this.state.redirectToEmp) {
      return <Navigate to="/employer-dashboard" />;
    }

    return (
      <div id="container">
        <div id="header">
          <img className="logo" src="/logo.png" alt="Logo" />
          <div className="logotext">
            <span>Job Recruitment</span> Portal
          </div>

          <div className="header-links">
            <a href="#jobs" className="header-link" onClick={this.handleShowJobs}>Jobs</a>
            {this.state.currentUser && (
              <a href="/" className="header-link" onClick={this.handleLogout}>Logout</a>
            )}
          </div>

          {this.state.currentUser ? (
            <div className="account-info">
              Welcome, <strong>{this.state.currentUser}</strong>
            </div>
          ) : (
            <>
              <img className="signinicon" src="/user.png" alt="User Icon" onClick={this.handleSignInClick} />
              <div className="signintext" onClick={this.handleSignInClick}>Sign In</div>
            </>
          )}
        </div>

        <div id="content">
          <div className="text1">India's No#1 Job Platform</div>
          <div className="text2">Your Job Search Ends Here</div>
          <div className="text3">Discover Career Options</div>

          {this.state.currentUser && this.state.role !== "employer" && this.state.showJobs && (
            <>
              <div className="searchbar">
                <input type="text" className="searchtext" placeholder="Search Jobs By Skill" />
                <input type="text" className="searchlocation" placeholder="Job Location" />
                <button className="searchbutton">Search Jobs</button>
              </div>

              <h3 id="jobs">Available Jobs</h3>
              {this.state.jobs.length > 0 ? (
                <ul>
                  {this.state.jobs.map((job, index) => (
                    <li key={index} className="job-item">
                      <strong>{job.title}</strong>
                      <p>{job.description}</p>
                      {job.vacancies !== undefined && <p>Vacancies: {job.vacancies}</p>}
                      {job.expiry && (
                        <p><strong>Last Date to Apply:</strong> {job.expiry}</p>
                      )}
                      {job.expiry && new Date().toISOString().split("T")[0] > job.expiry ? (
                        <button disabled className="apply-button">Application Closed</button>
                      ) : job.applicants && job.applicants.includes(this.state.currentUser) ? (
                        <button disabled className="applied-button">Applied</button>
                      ) : (
                        <button onClick={() => this.applyForJob(index)}>Apply</button>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="job-availability">No jobs available at the moment. Check back later!</p>
              )}
            </>
          )}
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
  }
}
