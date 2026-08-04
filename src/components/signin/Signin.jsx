import React, { useEffect, useState } from "react";
import "./signin.css";

import { NavLink, Link, useNavigate } from "react-router-dom";
import { auth, login } from "../../Firebase";
import { onAuthStateChanged } from "firebase/auth";

function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // const navigate = useNavigate();

  const user_auth = async (e) => {
    e.preventDefault();
    const authenticate = await login(email, password);
    console.log(authenticate);
    if (authenticate) {
      navigate("/");
    } else {
      alert("Invalid email or password");
    }
  };

  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    onAuthStateChanged(auth, async (user) => {
      setUser(user);
      console.log(user);

      if (user) {
        console.log("Logged in");
        navigate("/");
      } else {
        console.log("logged out");
        // navigate("/signin");
      }
    });
  }, []);

  useEffect(() => {
    if (user) {
      console.log("Logged in");
      navigate("/");
    } else {
      console.log("logged out");
      // navigate("/signin");
    }
  }, [navigate]);

  return (
    <div className="signin">
      <img
        src="https://www.freepnglogos.com/uploads/netflix-logo-0.png"
        alt="logo"
      />
      <div className="signin-form">
        <h1 className="h-siginin">Sign In</h1>
        <input
          value={email}
          id="form-input"
          type="text"
          placeholder="Email or phone number"
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
        <input
          value={password}
          id="form-input2"
          type="text"
          placeholder="Password"
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />

        <button onClick={user_auth}>Continue</button>
        <div className="form-help">
          <div className="remember">
            <input type="checkbox" />
            <label>Remember me</label>
          </div>
          <p>Need Help?</p>
        </div>
        <div className="signup">
          <span>
            <span className="footer-1">New to Netflix? </span>
            <Link to="/login" className="signup-a">
              Sign up now.
            </Link>
          </span>
        </div>
        <br />
        <div className="footer-1a">
          <span className="footer-1">
            This page is protected by Google reCAPTCHA to ensure you're not a
            bot
          </span>
          <a href="">Learn more.</a>
        </div>
      </div>
    </div>
  );
}

export default Signin;
