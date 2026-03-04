import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";
import image19 from "../assets/images/g1.jpg";
import image20 from "../assets/images/g2.jpg";
import image21 from "../assets/images/g3.jpg";
import image22 from "../assets/images/g4.jpg";
function Home() {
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
      <section class="py-5 bg-dark text-light mt-3">
<div class="container mt-3">

<h2 class="fw-bold text-warning mb-3">Power Your Projects with Quality Electrical Supplies</h2>

<p class="lead">
Discover a wide range of electrical products including wires, switches,
LED lights, circuit breakers, and electrical accessories designed for
homes, offices, and industrial use.
</p>



</div>
</section>

     <section class="py-5" style={{background:"linear-gradient(135deg,#0d6efd,#6610f2);"}}>

<div class="container">

<h2 class="text-center text-black fw-bold mb-5">Our Electrical Brands</h2>

<div class="row g-4">
<div class="col-md-4">
<div class="card text-center shadow border-0 p-4 bg-success-subtle">
<div class="mb-3 fs-1 text-primary">💡</div>
<h5 class="fw-bold">Philips</h5>
<p class="text-muted">High quality lighting solutions.</p>
</div>
</div>


<div class="col-md-4">
<div class="card text-center shadow border-0 p-4 bg-success-subtle">
<div class="mb-3 fs-1 text-warning">⚡</div>
<h5 class="fw-bold">Havells</h5>
<p class="text-muted">Premium electrical equipment.</p>
</div>
</div>


<div class="col-md-4">
<div class="card text-center shadow border-0 p-4 bg-success-subtle">
<div class="mb-3 fs-1 text-danger">🔌</div>
<h5 class="fw-bold">Anchor</h5>
<p class="text-muted">Modern switches and sockets.</p>
</div>
</div>


<div class="col-md-4">
<div class="card text-center shadow border-0 p-4 bg-success-subtle">
<div class="mb-3 fs-1 text-success">🔋</div>
<h5 class="fw-bold">Bajaj</h5>
<p class="text-muted">Reliable electrical appliances.</p>
</div>
</div>


<div class="col-md-4">
<div class="card text-center shadow border-0 p-4 bg-success-subtle">
<div class="mb-3 fs-1 text-info">🛠</div>
<h5 class="fw-bold">Syska</h5>
<p class="text-muted">LED lights and accessories.</p>
</div>
</div>


<div class="col-md-4">
<div class="card text-center shadow border-0 p-4 bg-success-subtle">
<div class="mb-3 fs-1 text-dark">⚙</div>
<h5 class="fw-bold">Polycab</h5>
<p class="text-muted">Top quality wires and cables.</p>
</div>
</div>

</div>

</div>

</section>
<div class="container py-5">

<h2 class="text-center mb-4">Special Offers</h2>

<div class="row">

<div class="col-md-4 mb-2">

<div class="card bg-warning-subtle p-3">

<h5>20% Off LED Bulbs</h5>
<p>Limited time offer.</p>

</div>
</div>


<div class="col-md-4 mb-2">

<div class="card bg-info-subtle p-3">

<h5>Buy 2 Extension Boards</h5>
<p>Get 1 Free.</p>

</div>
</div>


<div class="col-md-4 mb-2">

<div class="card bg-danger-subtle p-3">

<h5>Discount on Wires</h5>
<p>Up to 30% off.</p>

</div>
</div>

</div>

</div>

<section class="py-5">
<div class="container">

<h2 class="text-center mb-4"> Gallery</h2>

<div class="row">

<div class="col-md-3 mb-2">
<img src={image19} class="img-fluid rounded"/>
</div>



<div class="col-md-3 mb-2">
<img src={image20} class="img-fluid rounded"/>
</div>
<div class="col-md-3 mb-2">
<img src={image21} class="img-fluid rounded"/>
</div>
<div class="col-md-3 mb-2">
<img src={image22} class="img-fluid rounded"/>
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

export default Home;