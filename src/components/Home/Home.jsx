import React, { useEffect, useState } from "react";
import Navbar from "../Navbar/Navbar.jsx";
import "./home.css";
import Banner from "../images/banner1.png";
import Banner2 from "../images/banner2.png";
import Title from "../images/title.png";
import Info from "../images/info.png";
import Play from "../images/play-button-arrowhead.png";
import Titlecard from "../Titlecard/Titlecard";
import { NavLink, Link } from "react-router-dom";

function Home() {
  const [data, setdata] = useState(0);

  const bannerImages = [
    {
      src: Banner,
      title: "Shadow of Truth",
      description:
        "A gripping psychological thriller that follows a determined investigative journalist who uncovers a web of buried secrets after a series of mysterious disappearances shakes a quiet town.",
    },
    {
      src: Banner2,
      title: "The Last Kingdom",
      description:
        "A historical drama series that follows the life of Uhtred of Bebbanburg, a Saxon nobleman who is captured and raised by Vikings, as he navigates the political and military landscape of 9th century England.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setdata((prev) => (prev + 1) % bannerImages.length);
    }, 3000);

    console.log("render");

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home">
      <Navbar />
      <div className="hero">
        <NavLink to="/player">
          <img src={bannerImages[data].src} alt="" className="hero-banner" />
        </NavLink>
        <div className="hero-caption">
          <h1 className="caption-title">{bannerImages[data].title}</h1>

          <p>{bannerImages[data].description}</p>
          <div className="hero-btn">
            <button className="hero-btn1">
              <img src={Play} className="hero-btn-play" alt="" />
              Play
            </button>
            <button className="hero-btn2">
              <img src={Info} className="hero-btn-info" alt="" /> More info
            </button>
          </div>
        </div>
      </div>
      <Titlecard />
      <Titlecard title={"Popular on Netflix"} category={"now_playing"} />
      <Titlecard title={"Only on Netflix"} category={"popular"} />
      <Titlecard title={"Upcoming"} category={"upcoming"} />
      <Titlecard title={"Top Picks for you"} category={"top_rated"} />
    </div>
  );
}

export default Home;
