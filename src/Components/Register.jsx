import React from "react";

function Register() {
  return (
    <form>
      <h1>Register</h1>
      <div className="input-box">
        <input type="text" placeholder="Username" required />
        <i className="fa-solid fa-user"></i>
      </div>
      <div className="input-box">
        <input type="email" placeholder="Email" required />
        <i className="fa-solid fa-envelope"></i>
      </div>
      <div className="input-box">
        <input type="password" placeholder="Password" required />
        <i className="fa-solid fa-lock"></i>
      </div>
      <button className="btn">Register</button>
      <p>Or register with social platforms</p>
      <div className="social-icons">
        <a href="#"><i className="fab fa-facebook-f"></i></a>
        <a href="#"><i className="fab fa-google"></i></a>
        <a href="#"><i className="fab fa-github"></i></a>
        <a href="#"><i className="fab fa-linkedin-in"></i></a>
      </div>
    </form>
  );
}

export default Register;
