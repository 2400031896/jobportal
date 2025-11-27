import React, { Component } from "react";
import { Navigate, Link } from "react-router-dom";
import "./SigninSignup.css"; // Import shared CSS

export default class Signup extends Component {
  constructor(props) {
    super(props);
    this.state = {
      fullname: "",
      email: "",
      role: "jobseeker",
      password: "",
      confirmPassword: "",
      registerMessage: "",
      redirectToSignin: false,
    };
  }

  handleChange = (event) => {
    this.setState({ [event.target.name]: event.target.value });
  };

  handleRegister = () => {
    const { fullname, email, role, password, confirmPassword } = this.state;

    if (!fullname || !email || !role || !password || !confirmPassword) {
      this.setState({ registerMessage: "All fields are required!" });
      return;
    }

    if (password !== confirmPassword) {
      this.setState({ registerMessage: "Passwords do not match!" });
      return;
    }

    const username = email.split("@")[0];
    const savedUsers = JSON.parse(localStorage.getItem("users")) || {};

    if (savedUsers[username]) {
      this.setState({ registerMessage: "User already exists!" });
      return;
    }

    // Save user details including role
    savedUsers[username] = { fullname, password, role };
    localStorage.setItem("users", JSON.stringify(savedUsers));

    this.setState({ registerMessage: "Registration Successful! Redirecting to Login...", redirectToSignin: true });

    setTimeout(() => {
      this.setState({ redirectToSignin: true });
    }, 1500);
  };

  render() {
    if (this.state.redirectToSignin) {
      return <Navigate to="/signin" />;
    }

    return (
      <div className="auth-container">
        <div className="auth-header">Sign Up</div>
        <input
          type="text"
          name="fullname"
          className="auth-input"
          placeholder="Full Name"
          onChange={this.handleChange}
        />
        <input
          type="email"
          name="email"
          className="auth-input"
          placeholder="Email"
          onChange={this.handleChange}
        />
        <select name="role" className="auth-input" onChange={this.handleChange}>
          <option value="jobseeker">Job Seeker</option>
          <option value="employer">Employer</option>
        </select>
        <input
          type="password"
          name="password"
          className="auth-input"
          placeholder="Password"
          onChange={this.handleChange}
        />
        <input
          type="password"
          name="confirmPassword"
          className="auth-input"
          placeholder="Confirm Password"
          onChange={this.handleChange}
        />
        <button className="auth-button" onClick={this.handleRegister}>
          Register
        </button>

        {this.state.registerMessage && <p className="message">{this.state.registerMessage}</p>}

        <div className="auth-switch">
          Already have an account? <Link to="/signin">Login here</Link>
        </div>
      </div>
    );
  }
}
