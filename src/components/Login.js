import React, { useState } from "react";
import Swal from "sweetalert2";

export default function Login() {
  const [showLogin, setShowLogin] = useState(true); // true=login, false=register, "forgot"=forgot

  const toggleForms = () => setShowLogin(!showLogin);
  const handleForgotClick = () => setShowLogin("forgot");

  const handleLogin = (e) => {
    e.preventDefault();
    Swal.fire({
      title: "Success",
      text: "You have logged in successfully!",
      icon: "success",
      confirmButtonText: "Go to WeatherApp",
    }).then(() => {
      window.location.href = "/index"; // redirect to homepage
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    Swal.fire({
      title: "Success",
      text: "Your account has been created!",
      icon: "success",
      confirmButtonText: "Go to Home",
    }).then(() => {
      window.location.href = "/"; // redirect to homepage
    });
  };

  const handleForgot = (e) => {
    e.preventDefault();
    Swal.fire("Success", "Password reset email sent!", "success").then(() => {
      setShowLogin(true);
    });
  };

  return (
    <div className="login-page-wrapper">
      {/* Video Background */}
      <video className="video-bg" autoPlay muted loop>
        <source
          src="https://www.videvo.net/videvo_files/converted/2016_08/preview/160731_Clouds_03.mp4700.mp4"
          type="video/mp4"
        />
        Your browser does not support HTML5 video.
      </video>

      <div className="container">
        {/* Left Panel */}
        <div className="left">
          <h2 id="side-title">
            {showLogin === true
              ? "Hello, Welcome!"
              : showLogin === false
              ? "Create Account"
              : "Forgot Password"}
          </h2>
          <p id="side-text">
            {showLogin === true
              ? "Don't have an account?"
              : showLogin === false
              ? "Already have an account?"
              : "Enter your email to reset password"}
          </p>
          {showLogin !== "forgot" && (
            <button id="toggle-btn" onClick={toggleForms}>
              {showLogin ? "Register" : "Login"}
            </button>
          )}
        </div>

        {/* Right Panel */}
        <div className="right">
          {/* Login Form */}
          {showLogin === true && (
            <form className="form active" onSubmit={handleLogin}>
              <h2>Login</h2>
              <div className="input-box">
                <input type="text" placeholder="Username" required />
                <i className="fa fa-user"></i>
              </div>
              <div className="input-box">
                <input type="password" placeholder="Password" required />
                <i className="fa fa-lock"></i>
              </div>
              <div className="forgot-link">
                <a onClick={handleForgotClick}>Forgot Password?</a>
              </div>
              <button className="btn" type="submit">Login</button>
            </form>
          )}

          {/* Register Form */}
          {showLogin === false && (
            <form className="form" onSubmit={handleRegister}>
              <h2>Register</h2>
              <div className="input-box">
                <input type="text" placeholder="Full Name" required />
                <i className="fa fa-user"></i>
              </div>
              <div className="input-box">
                <input type="email" placeholder="Email" required />
                <i className="fa fa-envelope"></i>
              </div>
              <div className="input-box">
                <input type="password" placeholder="Password" required />
                <i className="fa fa-lock"></i>
              </div>
              <div className="input-box">
                <input type="password" placeholder="Confirm Password" required />
                <i className="fa fa-lock"></i>
              </div>
              <button className="btn" type="submit">Register</button>
            </form>
          )}

          {/* Forgot Password Form */}
          {showLogin === "forgot" && (
            <form className="form" onSubmit={handleForgot}>
              <h2>Forgot Password</h2>
              <div className="input-box">
                <input type="email" placeholder="Enter your Email" required />
                <i className="fa fa-envelope"></i>
              </div>
              <button className="btn" type="submit">Submit</button>
            </form>
          )}
        </div>
      </div>

      {/* Corrected Internal CSS */}
      <style>{`
        * { margin:0; padding:0; box-sizing:border-box; font-family:'Poppins', sans-serif; }
        
        body, html { 
          height:100%; 
          width:100%;
          background-color: #e9eef7; /* Fallback background */
        }
        
        .login-page-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          padding: 1rem;
        }

        .video-bg { 
          position: fixed; 
          top: 50%; 
          left: 50%; 
          transform: translate(-50%, -50%);
          min-width: 100%; 
          min-height: 100%;
          width: auto;
          height: auto;
          z-index: -1; 
          filter: brightness(0.9);
        }
        
        .container {
          display: flex;
          width: 900px;
          max-width: 100%;
          background: rgba(255, 255, 255, 0.95);
          border-radius: 25px;
          overflow: hidden;
          box-shadow: 0 15px 40px rgba(0,0,0,0.12);
        }
        
        .left {
          flex: 0.9; /* Give it slightly less space */
          background: #6a8afc;
          color: #fff;
          display: flex;
          justify-content: center;
          align-items: center;
          flex-direction: column;
          padding: 40px;
          text-align: center;
          /* This creates the beautiful curve from the image */
          border-radius: 0 60% 60% 0 / 0 40% 60% 0;
        }
        
        .left h2 { font-size: 28px; margin-bottom: 15px; font-weight: 600; }
        .left p { font-size: 16px; margin-bottom: 25px; opacity: 0.9; }
        #toggle-btn { 
          background: transparent; 
          border: 2px solid #fff; 
          padding: 12px 35px; 
          border-radius: 30px; 
          color: #fff; 
          cursor: pointer; 
          font-size: 16px; 
          font-weight: 500;
          transition: 0.3s ease; 
        }
        #toggle-btn:hover { background: #fff; color: #6a8afc; }

        .right { 
          flex: 1.1; /* Give more space to the form */
          padding: 50px 60px; 
          display: flex; 
          justify-content: center; 
          align-items: center; 
        }

        .form { width: 100%; max-width: 330px; }
        .form h2 { font-size: 28px; margin-bottom: 30px; color: #333; font-weight: 600; text-align: left; }
        
        .input-box { margin-bottom: 20px; position: relative; }
        .input-box input { 
          width: 100%; 
          padding: 14px 45px 14px 20px; 
          border: 1px solid #ddd; 
          border-radius: 12px; 
          outline: none; 
          font-size: 15px; 
          transition: 0.3s; 
          background: #f7f9fc;
        }
        .input-box input:focus { border-color: #6a8afc; }
        .input-box i { position: absolute; right: 20px; top: 50%; transform: translateY(-50%); color: #aaa; }
        
        .forgot-link { text-align: right; font-size: 14px; margin-top: -10px; margin-bottom: 20px; }
        .forgot-link a { color: #555; text-decoration: none; cursor: pointer; }
        .forgot-link a:hover { color: #6a8afc; }
        
        .btn { 
          width: 100%; 
          background: #6a8afc; 
          border: none; 
          padding: 15px; 
          border-radius: 12px; 
          color: #fff; 
          font-size: 16px; 
          font-weight: 600;
          cursor: pointer; 
          transition: all 0.3s; 
        }
        .btn:hover { background: #5570d9; }

        @media (max-width: 800px) {
          .container { flex-direction: column; }
          .left { border-radius: 0; }
        }
      `}</style>
    </div>
  );
}
