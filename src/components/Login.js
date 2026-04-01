import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import amazonlogo2 from "../images/amazonlogo2.png";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase";
import "./Login.css";

const Login = () => {
  // Used to navigate to another page after login/register
  const navigate = useNavigate();

  // Local state for email and password inputs
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Handle user sign-in
  const signIn = (e) => {
    e.preventDefault(); // Prevent page refresh

    // Firebase login function
    signInWithEmailAndPassword(auth, email, password)
      .then((authUser) => {
        // If login successful → redirect to homepage
        if (authUser) {
          navigate("/");
        }
      })
      .catch((error) => alert(error.message)); 
  };

  // Handle new user registration
  const register = (e) => {
    e.preventDefault();

    // Firebase register function
    createUserWithEmailAndPassword(auth, email, password)
      .then((authUser) => {
        // If account created → redirect to homepage
        if (authUser) {
          navigate("/");
        }
      })
      .catch((error) => alert(error.message));
  };

  return (
    <div className="login">
      <Link to="/">
        <img className="login-logo" src={amazonlogo2} alt="amazonlogo" />
      </Link>

      <div className="login-container">
        <h2>Sign in or create an account</h2>

        <form>
          <h5>E-mail</h5>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)} // Update email state
          />

          <h5>Password</h5>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)} // Update password state
          />

          <button
            className="login-signin-button"
            type="submit"
            onClick={signIn}
          >
            Sign In
          </button>

          <p>
            By continuing, you agree to Amazon's Conditions of Use and Privacy
            Notice.
          </p>

          <button className="login-register-button" onClick={register}>
            Create your Amazon Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
