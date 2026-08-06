import React, { useEffect, useRef } from "react";
import "./navbar.css";
import { logout } from "../../Firebase.js";

function Navbar() {
  const navRef = useRef();

  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY >= 80) {
        navRef.current.classList.add("nav-dark");
      } else {
        navRef.current.classList.remove("nav-dark");
      }
    });
  }, []);

  return (
    <div className="navbar" ref={navRef}>
      <img
        id="netflix"
        src="https://www.freepnglogos.com/uploads/netflix-logo-0.png"
        alt=""
      />
      <div className="nav-list">
        <ul id="list">
          <li>Home</li>
          <li>Tv Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Languages</li>
        </ul>
      </div>
      <div className="nav-search">
        <img
          id="search-icon"
          src="https://www.freepnglogos.com/uploads/search-png/search-icon-transparent-images-vector-16.png"
          alt="search-icon"
        />
        <p>Children</p>
        <img
          src="https://www.freepnglogos.com/uploads/temple-bell-png/temple-bell-call-chat-communication-connection-creative-grid-24.png"
          alt="notification-bell"
        />
        <div className="nav-search-img">
          <img
            src="https://www.shutterstock.com/image-vector/editable-vector-smile-arrow-symbol-600nw-2587560507.jpg"
            alt=""
          />
          <img
            src="https://img.icons8.com/?size=48&id=E5UiWxqUs8v3&format=png"
            alt=""
          />
          <div className="dropdown">
            <p
              onClick={() => {
                logout();
              }}
            >
              Sign out
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
