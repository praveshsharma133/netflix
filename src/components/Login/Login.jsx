import React, { useEffect, useState } from "react";
import "./login.css";
import { NavLink, useNavigate } from "react-router-dom";
import { auth, signup } from "../../Firebase.js";
import { onAuthStateChanged } from "firebase/auth";

function Login() {
  const [passwordState, setPasswordState] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const user_auth = async (e) => {
    e.preventDefault();
    await signup(email, password);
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
    <>
      <div className="login">
        <img
          src="https://www.freepnglogos.com/uploads/netflix-logo-0.png"
          alt="logo"
        />

        <div className="login-form">
          <p>Unlimited movies, TV shows</p>
          <p className="h1">and more.</p>
          <br />
          <h3>Watch anywhere. Cancel anytime.</h3>
          <br />
          <h4>
            Ready to watch? Enter your email to create or restart your
            membership.
          </h4>
          <div className="button">
            <input
              value={email}
              id="login-input1"
              type="text"
              placeholder="Email address"
              onChange={(e) => {
                setEmail(e.target.value);
              }}
            />
            {passwordState === false ? (
              <></>
            ) : (
              <input
                value={password}
                id="login-input2"
                type="text"
                placeholder="Password"
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
              />
            )}
          </div>
          <br />
          {passwordState === false ? (
            <button onClick={() => setPasswordState(true)}>Get Started</button>
          ) : (
            <button className="button-signup" onClick={user_auth}>
              Sign Up
            </button>
          )}
        </div>
        <NavLink to="/signin">
          <button className="btn">Signin</button>
        </NavLink>
      </div>
    </>
  );
}

export default Login;
