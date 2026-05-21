import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";

import App from "./App";

import AuthProvider from "./context/AuthContext";
import ThemeProvider from "./context/ThemeContext";

import { ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>

    <ThemeProvider>

      <AuthProvider>

        <App />

        <ToastContainer position="top-center" />

      </AuthProvider>

    </ThemeProvider>

  </React.StrictMode>
);