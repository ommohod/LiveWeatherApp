import React from "react";
import { useNavigate } from "react-router-dom";
import "./FrontPage.css"; // Keep your rain, clouds, and hero section CSS here

export default function FrontPage() {
  const navigate = useNavigate();

  // Generate 150 raindrops with random properties
  const drops = Array.from({ length: 150 }).map(() => ({
    left: Math.random() * 100 + "%",
    height: 10 + Math.random() * 20 + "px",
    width: 1 + Math.random() * 2 + "px",
    duration: 0.5 + Math.random() * 1.5 + "s",
    delay: Math.random() * 2 + "s",
    opacity: 0.3 + Math.random() * 0.7,
    tilt: -10 + Math.random() * 20 + "deg",
  }));

  return (
    <div className="containers">
      {/* Clouds */}
      <div className="cloud cloud1"></div>
      <div className="cloud cloud2"></div>
      <div className="cloud cloud3"></div>

      {/* Raindrops */}
      <div className="raindrops">
        {drops.map((drop, i) => (
          <div
            key={i}
            className="drop"
            style={{
              left: drop.left,
              height: drop.height,
              width: drop.width,
              animationDuration: drop.duration,
              animationDelay: drop.delay,
              opacity: drop.opacity,
              transform: `rotate(${drop.tilt})`,
            }}
          ></div>
        ))}
      </div>

      {/* Hero Section */}
      <section className="hero">
        <h1>Rain Alert & Safety App</h1>
        <p>Stay safe with live weather updates and flood alerts.</p>
        <div className="buttons">
          <button
            className="login-btn"
            onClick={() => navigate("/login")} // <- Navigate to login page
          >
            Sign Up
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer>
        &copy; 2025 Rain Alert & Safety App. All rights reserved.
      </footer>
    </div>
  );
}