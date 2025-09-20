import React from 'react'
import "../Css/Footer.styled.css"
import {  Link } from "react-router-dom";
function Footer() {
  return (
    <div className='container'>
     <div className='row mt-3'>
      <div className='col-md-6 col-12 '>
          <Link className="navbar-brand ps-2 ps-md-0" to="/">Logo</Link>
      </div>
      <div className='col-md-6 col-10 row justify-content-between'>
              <ul className="nav flex-md-row flex-column">     
                <li className="nav-item">
                 <h3><Link className="nav-link " to="/Courses">Courses</Link></h3> 
                </li>
                <li className="nav-item">
                  <h3><Link className="nav-link " to="/Teachers">Teachers</Link></h3> 
                </li>
                <li className="nav-item">
                  <h3><Link className="nav-link " to="/ContactUs">Contact Us</Link></h3> 
                </li>
              </ul>
      </div>
     </div>
    </div>
  )
}

export default Footer
