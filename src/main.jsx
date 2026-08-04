import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import {
  BrowserRouter,
  // createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Signin from "./components/signin/Signin.jsx";
import Layout from "./Layout.jsx";
import Login from "./components/Login/Login.jsx";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <Layout />,
//     children: [
//       { index: true, element: <Signin /> },
//       { path: "login", element: <Login /> },
//     ],
//   },
// ]);

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
  // <RouterProvider router={router} />,
);
