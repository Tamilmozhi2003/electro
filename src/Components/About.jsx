import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image13 from "../assets/images/about.jpg";
import image14 from "../assets/images/e1.jpg";
import image15 from "../assets/images/e2.jpg";
import image16 from "../assets/images/e3.jpg";
import image17 from "../assets/images/e4.jpg";
import image18 from "../assets/images/about1.jpg";
function About() {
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



<div className=" mt-2 mb-2">
  <img src ={image13} className="d-block w-100" alt="bike"/>
</div>

<section class="py-5 bg-light">

<div class="container">

<h2 class="text-center fw-bold mb-5">Our Professional Electricians</h2>

<div class="row g-4">


<div class="col-12 col-md-6 col-lg-3">

<div class="card shadow-sm text-center h-100">

<img src={image14} class="card-img-top"/>

<div class="card-body">

<h5 class="fw-bold">Rajesh Kumar</h5>

<p class="text-muted small">
Expert in home wiring, lighting installation, and electrical repairs.
</p>

<div class="text-warning mb-2">
★★★★★
</div>

<button class="btn btn-primary btn-sm">
Book Service
</button>

</div>

</div>

</div>



<div class="col-12 col-md-6 col-lg-3">

<div class="card shadow-sm text-center h-100">

<img src={image15} class="card-img-top"/>

<div class="card-body">

<h5 class="fw-bold">Arjun Sharma</h5>

<p class="text-muted small">
Specialist in electrical panel setup and circuit breaker installation.
</p>

<div class="text-warning mb-2">
★★★★★
</div>

<button class="btn btn-primary btn-sm">
Book Service
</button>

</div>

</div>

</div>



<div class="col-12 col-md-6 col-lg-3">

<div class="card shadow-sm text-center h-100">

<img src={image16} class="card-img-top"/>

<div class="card-body">

<h5 class="fw-bold">Vikram Patel</h5>

<p class="text-muted small">
Professional electrician for office wiring and lighting systems.
</p>

<div class="text-warning mb-2">
★★★★☆
</div>

<button class="btn btn-primary btn-sm">
Book Service
</button>

</div>

</div>

</div>



<div class="col-12 col-md-6 col-lg-3">

<div class="card shadow-sm text-center h-100">

<img src={image17} class="card-img-top"/>

<div class="card-body">

<h5 class="fw-bold">Amit Verma</h5>

<p class="text-muted small">
Experienced in inverter installation and electrical maintenance.
</p>

<div class="text-warning mb-2">
★★★★★
</div>

<button class="btn btn-primary btn-sm">
Book Service
</button>

</div>

</div>

</div>

</div>

</div>

</section>


<section class="py-5 bg-light">

<div class="container">

<div class="row align-items-center">
<div class="col-md-6">

<h2 class="fw-bold mb-3">About Our Electrical Supply Store</h2>

<p class="text-muted">
We are a trusted supplier of high-quality electrical products for homes,
offices, and industrial projects. Our store offers reliable wiring
materials, lighting solutions, switches, and safety equipment.
</p>

<p class="text-muted">
With years of experience in the electrical industry, we provide
durable products from top brands to ensure safety and efficiency
in every installation.
</p>
<p class="text-muted">We work with top electrical brands to ensure that every product we offer delivers excellent performance and long-lasting reliability. Whether you are upgrading your home lighting,
   installing new wiring, or managing a large electrical project, we provide the materials you need at competitive prices.</p>

</div>


<div class="col-md-6 text-center">

<img src={image18}
class="img-fluid rounded shadow"/>

</div>

</div>

</div>

</section>
<section class="py-5 bg-light">

<div class="container">

<div class="row text-center g-4">


<div class="col-12 col-md-6 col-lg-3">

<div class="p-4 shadow-sm bg-white rounded">

<i class="bi bi-lightning-charge fs-1 text-warning"></i>

<h5 class="fw-bold mt-3">Quality Products</h5>

<p class="small text-muted">
We provide reliable electrical products for homes and industries.
</p>

</div>

</div>



<div class="col-12 col-md-6 col-lg-3">

<div class="p-4 shadow-sm bg-white rounded">

<i class="bi bi-tools fs-1 text-primary"></i>

<h5 class="fw-bold mt-3">Expert Electricians</h5>

<p class="small text-muted">
Professional electricians for installation and maintenance services.
</p>

</div>

</div>

<div class="col-12 col-md-6 col-lg-3">

<div class="p-4 shadow-sm bg-white rounded">

<i class="bi bi-shield-check fs-1 text-success"></i>

<h5 class="fw-bold mt-3">Safety First</h5>

<p class="small text-muted">
Our electrical equipment ensures maximum safety and durability.
</p>

</div>

</div>



<div class="col-12 col-md-6 col-lg-3">

<div class="p-4 shadow-sm bg-white rounded">

<i class="bi bi-truck fs-1 text-danger"></i>

<h5 class="fw-bold mt-3">Fast Delivery</h5>

<p class="small text-muted">
Quick and reliable delivery of electrical supplies to your location.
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

export default About;