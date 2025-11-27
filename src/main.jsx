import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom"; 
import "./index.css";
import App from "./App.jsx";
import Emp from "./Emp.jsx";
import Signin from "./Signin.jsx"; 
import Signup from "./Signup.jsx"; 

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/employer-dashboard" element={<Emp />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
