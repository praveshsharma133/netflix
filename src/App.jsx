import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./components/Home/Home.jsx";
import Login from "./components/Login/Login.jsx";
import Signin from "./components/signin/Signin.jsx";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { auth } from "./Firebase.js";
import Player from "./components/Player/Player.jsx";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading)
    return (
      <div
        style={{
          backgroundColor: "black",
          color: "red",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        Loading...
      </div>
    );

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={user ? <Home /> : <Navigate to="/signin" replace />}
        />
        <Route
          path="/login"
          element={user ? <Navigate to="/" replace /> : <Login />}
        />
        <Route
          path="/signin"
          element={user ? <Navigate to="/" replace /> : <Signin />}
        />
        <Route path="/player/:id" element={<Player />} />
      </Routes>
    </>
  );
}

export default App;
