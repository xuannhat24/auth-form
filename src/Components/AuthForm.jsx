import React, { useState } from "react";
import Login from "./Login";
import Register from "./Register";

function AuthForm() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className={`container ${isActive ? "active" : ""}`}>
      {/* Login */}
      <div className="form-container sign-in-container">
        <Login />
      </div>

      {/* Register */}
      <div className="form-container sign-up-container">
        <Register />
      </div>

      {/* Overlay */}
      <div className="overlay-container">
        <div className="overlay">
          <div className="overlay-panel overlay-left">
            <h1>Welcome Back!</h1>
            <p>Already have an account?</p>
            <button className="ghost btn" onClick={() => setIsActive(false)}>
              Login
            </button>
          </div>
          <div className="overlay-panel overlay-right">
            <h1>Hello, Welcome!</h1>
            <p>Don't have an account?</p>
            <button className="ghost btn" onClick={() => setIsActive(true)}>
              Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthForm;
