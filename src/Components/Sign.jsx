import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function Contact() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'hsl(201, 91%, 37%)'}}
      
      >
        <div className="container-fluid">
          {/* Brand Logo + Text */}
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: "45px", height: "45px", borderRadius: "8px" }}
            />
            POWERIX
          </Link>
      
          {/* Toggler */}
          <button
            className="navbar-toggler bg-white mx-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
      
          {/* Menu Items */}
           <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
          <ul className="navbar-nav align-items-lg-center">
                                  <li className="nav-item mx-2">
                                    <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
                                  </li>
                               <li className="nav-item mx-2">
                                    <Link to="/Products" className="nav-link text-black d-flex align-items-center">Electrical</Link>
                                  </li>
                                  <li className="nav-item mx-2">
                                    <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
                                  </li>
                                  <li className="nav-item mx-2">
                                    <Link to="/Book" className="nav-link text-black d-flex align-items-center">Brands</Link>
                                  </li>
                                  
                                   <li className="nav-item mx-2">
                                    <Link to="/Contact" className="nav-link text-black d-flex align-items-center">get in Touch</Link>
                                  </li>             
      
              <li className="nav-item mx-2 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                 
                </form>
              
      </li>
      <li className="nav-item mx-2 py-2">
          <a href="tel:+91 9753467335" className="btn btn-success">
            📞 Call Us: +91 9763463335
          </a>
        </li>
              
      
              {/* Login Button */}
              <li className="nav-item mx-2">
                <Link
                  to="/login"
                  className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    <div className="container py-5">

  <div className="row justify-content-center">

    <div className="col-md-6">

      <div className="card shadow-lg border-0 p-4">

        <h2 className="text-center fw-bold text-success mb-4">
          ⚡ POWERIX Registration
        </h2>

        <form>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="form-label">
                <i className="bi bi-person-fill me-2"></i>First Name
              </label>
              <input 
                type="text" 
                className="form-control"
                placeholder="Enter first name"
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">
                <i className="bi bi-person-fill me-2"></i>Last Name
              </label>
              <input 
                type="text" 
                className="form-control"
                placeholder="Enter last name"
              />
            </div>

          </div>

          <div className="mb-3">
            <label className="form-label">
              <i className="bi bi-envelope-fill me-2"></i>Email Address
            </label>
            <input 
              type="email" 
              className="form-control"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              <i className="bi bi-telephone-fill me-2"></i>Phone Number
            </label>
            <input 
              type="tel" 
              className="form-control"
              placeholder="Enter phone number"
            />
          </div>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="form-label">
                <i className="bi bi-lock-fill me-2"></i>Password
              </label>
              <input 
                type="password" 
                className="form-control"
                placeholder="Create password"
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">
                <i className="bi bi-shield-lock-fill me-2"></i>Confirm Password
              </label>
              <input 
                type="password" 
                className="form-control"
                placeholder="Confirm password"
              />
            </div>

          </div>

          <div className="form-check mb-3">
            <input className="form-check-input" type="checkbox"/>
            <label className="form-check-label">
              I agree to Electrical Store Terms & Conditions
            </label>
          </div>

          <button className="btn btn-warning w-100 fw-bold">
            ⚡ Create Account
          </button>

          <p className="text-center mt-3">
            Already have an account? 
            <a href="#" className="text-decoration-none fw-bold"> Login</a>
          </p>

        </form>

      </div>

    </div>

  </div>

</div>
<footer class="pt-5 pb-4" style={{ backgroundColor: "#04494a" }}>

<div class="container">

<div class="row g-4">


<div class="col-md-3">
<h5 class="fw-bold text-danger">POWERIX</h5>
<p class="small text-white">
Providing reliable electrical supplies including wires,
switches, LED lights, and accessories for homes,
offices, and industrial projects.
</p>
</div>


<div class="col-md-3">
<h5 class="fw-bold text-danger">Our Products</h5>
<ul class="list-unstyled text-white">
<li>Electrical Wires</li>
<li>LED Lighting</li>
<li>Switches & Sockets</li>
<li>MCB & Circuit Breakers</li>
</ul>
</div>


<div class="col-md-3">
<h5 class="fw-bold text-danger">Our Services</h5>
<ul class="list-unstyled text-white">
<li>Electrical Equipment Supply</li>
<li>Lighting Solutions</li>
<li>Industrial Electrical Support</li>
<li>Customer Assistance</li>
</ul>
</div>


<div class="col-md-3 text-danger">
<h5 class="fw-bold">Contact Us</h5>
<p class="text-white small">📍 Bangalore, India</p>
<p class="text-white small">📞 +91 98765 43210</p>
<p class="text-white small">✉ info@electra.com</p>
</div>

</div>

<hr></hr>

<div class="text-center text-white small">
© 2026 Electra Electrical Supply Store. All Rights Reserved.
</div>

</div>

</footer>
      </>
  );
}

export default Contact;