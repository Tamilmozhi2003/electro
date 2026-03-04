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
        style={{ backgroundColor: 'hsl(201, 91%, 37%)' }}
      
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



<section class="py-5 bg-light">

<div class="container">

<div class="row align-items-center g-4">


<div class="col-md-6">

<h2 class="fw-bold mb-4">⚡ Power Your Projects With Us</h2>

<p class="text-muted">
"We provide reliable electrical supplies for homes, industries,
and professional electricians. Quality products and trusted service
are our top priorities."
</p>

<div class="mt-4">

<p><span class="fs-4 me-2">📍</span> 123 Electric Market, City</p>

<p><span class="fs-4 me-2">📞</span> +91 98765 43210</p>

<p><span class="fs-4 me-2">✉</span> support@electrosupply.com</p>

<p><span class="fs-4 me-2">⏰</span> Mon - Sat : 9AM - 7PM</p>

</div>

</div>



<div class="col-md-6 ">

<div class="card shadow border-0 p-4 bg-dark">

<h4 class="fw-bold mb-3 text-center text-white">Send Us a Message</h4>

<form>

<div class="mb-3">
<input type="text" class="form-control" placeholder="Your Name"/>
</div>

<div class="mb-3">
<input type="email" class="form-control" placeholder="Email Address"/>
</div>

<div class="mb-3">
<input type="text" class="form-control" placeholder="Phone Number"/>
</div>

<div class="mb-3">
<textarea class="form-control" rows="4" placeholder="Your Message"></textarea>
</div>

<button class="btn btn-warning w-100 fw-bold">
Submit Message
</button>

</form>

</div>

</div>

</div>

</div>

</section>

<section class="py-5 bg-light">

<div class="container">

<h2 class="text-center fw-bold mb-5">Why Contact Us</h2>

<div class="row g-4">

<div class="col-md-4">
<div class="card p-4 shadow-sm border-0 text-center bg-danger-subtle">
<h5 class="fw-bold">Expert Support</h5>
<p>
Our experienced team helps you choose the right electrical
products for your home, office, or industry.
</p>
</div>
</div>

<div class="col-md-4">
<div class="card p-4 shadow-sm border-0 text-center bg-danger-subtle">
<h5 class="fw-bold">Quality Products</h5>
<p>
We provide high-quality wires, switches, lights, and other
electrical supplies from trusted brands.
</p>
</div>
</div>

<div class="col-md-4">
<div class="card p-4 shadow-sm border-0 text-center bg-danger-subtle">
<h5 class="fw-bold">Fast Service</h5>
<p>
Get quick responses, reliable service, and the best
solutions for all your electrical needs.
</p>
</div>
</div>

</div>

</div>

</section>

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