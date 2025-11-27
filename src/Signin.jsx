import React, { Component } from "react";
import { Navigate, Link } from "react-router-dom";
import "./SigninSignup.css"; // Import shared CSS

export default class Signin extends Component {
  constructor(props) {
    super(props);
    this.state = {
      username: "",
      password: "",
      errorMessage: "",
      redirectTo: null, // Redirect based on role
    };
  }

  handleChange = (event) => {
    this.setState({ [event.target.name]: event.target.value });
  };

  handleSignIn = () => {
    const { username, password } = this.state;
    const savedUsers = JSON.parse(localStorage.getItem("users")) || {};

    if (savedUsers[username] && savedUsers[username].password === password) {
      const role = savedUsers[username].role; // Get user role

      // Store user session
      localStorage.setItem("currentUser", savedUsers[username].fullname);
      localStorage.setItem("role", role);

      // Redirect based on role
      this.setState({ redirectTo: role === "employer" ? "/employer-dashboard" : "/" });
    } else {
      this.setState({ errorMessage: "Invalid Username or Password!" });
    }
  };

  render() {
    if (this.state.redirectTo) {
      return <Navigate to={this.state.redirectTo} />;
    }

    return (
      <div className="auth-container">
        <div className="auth-header">Sign In</div>
        <input
          type="text"
          name="username"
          className="auth-input"
          placeholder="Username (Email Prefix)"
          onChange={this.handleChange}
        />
        <input
          type="password"
          name="password"
          className="auth-input"
          placeholder="Password"
          onChange={this.handleChange}
        />
        <button className="auth-button" onClick={this.handleSignIn}>
          Login
        </button>

        {this.state.errorMessage && <p className="error">{this.state.errorMessage}</p>}

        <div className="auth-switch">
          Don't have an account? <Link to="/signup">Register here</Link>
        </div>
      </div>
    );
  }
}
