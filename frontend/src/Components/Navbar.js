import React, { useState } from "react";
import "../Css/Footer.styled.css"
import {  Link } from "react-router-dom";

function Navbar() {

  return (
    <div className="container">
        <div className=" row ">
          <nav className="col-md-4 navbar">
                  <ul className="nav ">
                             <li className=" nav-item">
                <Link className="nav-link text-dark" to="/">Logo</Link>
              </li>
                  </ul>
          </nav>
          <div className="col-md-8 nav justify-content-start mt-3" id="navbarNav">
            <ul className="nav justify-content-center">
              <li className=" nav-item">
                <Link className="nav-link text-dark" to="/">Home</Link>
              </li>
              <li className=" nav-item">
                <Link className="nav-link text-dark" to="/Courses">Courses</Link>
              </li>
              <li className="nav-item">
                   <Link className="nav-link text-dark" to="/Teachers">Teachers</Link>

              </li>
              <li className="nav-item">
                <Link className="nav-link text-dark" to="/ContactUs">Contact</Link>
              </li>
              <li className="nav-item">
              <Link className="nav-link text-dark" to="/Login">Login/SignUp</Link>
              </li>
          
            </ul>
          </div>
        </div>
    </div>
  )
}

export default Navbar
