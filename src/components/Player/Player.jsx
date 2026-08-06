import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
// import "./player.css";

function Player() {
  const navigate = useNavigate();

  const { id } = useParams();
  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type: "",
  });

  useEffect(() => {
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0NzdmMTZkMGJhYzE0MWM3MmY4NmVjM2I2MGE1OTZmNSIsIm5iZiI6MTc4MjYyNDUyNC42MzM5OTk4LCJzdWIiOiI2YTQwYjEwY2NkZmUyYWNlNDUyMDQyNTAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.7NaSWKfDOiiwX81K9_ulSUn5rQ8TlPX5WjpJ0Q7Q27o",
      },
    };

    fetch(
      `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
      options,
    )
      .then((res) => res.json())
      .then((res) => setApiData(res.results[0]))
      .catch((err) => console.error(err));
  }, [id]);

  return (
    <div className="player">
      <img
        src="https://cdn-icons-png.flaticon.com/128/93/93634.png"
        alt=""
        onClick={() => {
          navigate(-1);
        }}
      />
      <iframe
        width="90%"
        height="90%"
        src={`https://www.youtube.com/embed/${apiData.key}`}
        title="Trailer"
        allowFullScreen
        frameBorder="0"
      ></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0, 10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  );
}

export default Player;
