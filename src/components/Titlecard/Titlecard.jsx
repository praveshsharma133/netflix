import React, { useEffect, useRef, useState } from "react";
import "./titlecard.css";
import { Link } from "react-router-dom";
// import card_data from "../images/card_data";

const Titlecard = ({ title, category }) => {
  const cardRef = useRef();
  const [apiData, setApiData] = useState([]);

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0NzdmMTZkMGJhYzE0MWM3MmY4NmVjM2I2MGE1OTZmNSIsIm5iZiI6MTc4MjYyNDUyNC42MzM5OTk4LCJzdWIiOiI2YTQwYjEwY2NkZmUyYWNlNDUyMDQyNTAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.7NaSWKfDOiiwX81K9_ulSUn5rQ8TlPX5WjpJ0Q7Q27o",
    },
  };

  const handleWheel = (e) => {
    e.preventDefault();
    cardRef.current.scrollLeft += e.deltaY;
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`,
      options,
    )
      .then((res) => res.json())
      .then((res) => setApiData(res.results))
      .catch((err) => console.error(err));

    cardRef.current.addEventListener("wheel", handleWheel);
  }, [category]);

  return (
    <div className="titlecard">
      <h1 className="titlecard-h1">{title ? title : "Popular on Netflix"}</h1>
      <div className="card-list" ref={cardRef}>
        {apiData.map((card, index) => {
          return (
            <Link to={`/player/${card.id}`} className="card" key={index}>
              <img
                className="card-img"
                src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path}
                alt=""
              />
              <p className="card-p">{card.original_title}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Titlecard;
