import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Weather from "./components/Weather";
import FrontPage from "./components/FrontPage"; 
import WeatherNearby from "./components/WeatherNearby"; // Import the new component

export default function App() {
  return (
    <Router>
      <Routes>
        {/* The FrontPage is the default page */}
        <Route path="/" element={<FrontPage />} />
        
        {/* The path for your login page */}
        <Route path="/login" element={<Login />} />
        
        {/* The path for your main weather app page */}
        <Route path="/index" element={<Weather />} />
        
        {/* NEW: The path for the nearby weather cards */}
        <Route path="/nearby" element={<WeatherNearby />} />
        
        {/* Optional: Redirect any unknown path back to the front page */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
