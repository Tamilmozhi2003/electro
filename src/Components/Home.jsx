import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";
import image1 from "../assets/images/home.jpg";
import image2 from "../assets/images/img1.jpg";
import image3 from "../assets/images/img2.jpg";
import image4 from "../assets/images/img3.jpg";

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
<div className="text-dark">

  <section
    className="d-flex align-items-center justify-content-center"
    style={{
      backgroundImage: `url(${image1})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      height: "90vh",
    }}
  >

    <div className="container py-5">
      <div className="row justify-content-center text-center">

        <div className="col-md-7">

         
          <div
            style={{
              backgroundColor: "rgba(0,0,0,0.5)",
              padding: "40px",
              borderRadius: "10px"
            }}
            className="text-white"
          >

            <h1 className="fw-bold display-5">
              ⚡ Powering Your Electrical Needs
            </h1>

            <p className="mb-4">
              Explore our wide range of electrical supplies including wires,
              switches, lighting, circuit breakers, and professional tools for
              homes, industries, and contractors.
            </p>

            <div className="d-flex justify-content-center gap-3 flex-wrap">

              <Link
                to="/products"
                className="btn btn-warning px-4 py-2 fw-bold"
              >
                Shop Electrical Products
              </Link>

              <Link
                to="/services"
                className="btn btn-outline-light px-4 py-2 fw-bold"
              >
                View Services
              </Link>

            </div>

          </div>

        </div>

      </div>
    </div>

  </section>

</div>


<section class="py-5">

<div class="container">

<h2 class="text-center mb-4">Featured Products</h2>

<div class="row">

<div class="col-md-4">

<div class="card">

<img src={image2}/>

<div class="card-body">

<h5>Electrical Wires</h5>
<p>High quality copper wiring.</p>

</div>
</div>
</div>


<div class="col-md-4">

<div class="card">

<img src={image3}/>

<div class="card-body">

<h5>LED Bulbs</h5>
<p>Energy saving lighting.</p>

</div>
</div>
</div>


<div class="col-md-4">

<div class="card">

<img src={image4}/>

<div class="card-body">

<h5>Switch Boards</h5>
<p>Durable electrical switches.</p>

</div>
</div>
</div>

</div>
</div>

</section>

<section class="py-5 bg-light">
<div class="container">

<h2 class="text-center fw-bold mb-5">Electrical Safety Tips</h2>

<div class="row g-4">

<div class="col-md-4">
<div class="card p-4 text-center shadow-sm bg-primary-subtle">
<h5>Use Quality Wires</h5>
<p>Always use certified wiring materials.</p>
</div>
</div>

<div class="col-md-4">
<div class="card p-4 text-center shadow-sm bg-primary-subtle">
<h5>Turn Off Power</h5>
<p>Always switch off electricity before repair.</p>
</div>
</div>

<div class="col-md-4">
<div class="card p-4 text-center shadow-sm bg-primary-subtle">
<h5>Use Circuit Breakers</h5>
<p>Protect your home from overload.</p>
</div>
</div>

</div>

</div>
</section>
<section class="py-5 bg-dark text-light">
<div class="container mt-3">

  <h2 class="fw-bold text-warning mb-3">Discover Quality Electrical Supplies</h2>

  <p class="lead">
    Explore a wide range of reliable electrical products designed for homes,
    offices, industries, and professional electricians.
  </p>

  <ul class="mt-3">
    <p>💡 LED Bulbs & Lighting Solutions</p>
    <p>🔌 Switches, Sockets & Plug Points</p>
    <p>⚡ Wires, Cables & Electrical Accessories</p>
    <p>🔋 Batteries, Inverters & Power Backup</p>
    <p>🧰 Tools & Electrical Installation Equipment</p>
  </ul>

</div>
</section>

<section class="py-5 bg-warning-subtle mt-3">

<div class="container">

<h2 class="text-center fw-bold mb-5">Our Electrical Services</h2>

<div class="row g-4">

<div class="col-md-4">

<div class="card p-4 text-center">

<h5>Home Wiring</h5>
<p>Professional electrical wiring installation.</p>

</div>
</div>

<div class="col-md-4">

<div class="card p-4 text-center">

<h5>Electrical Repair</h5>
<p>Fix wiring and electrical problems.</p>

</div>
</div>

<div class="col-md-4">

<div class="card p-4 text-center">

<h5>Industrial Supply</h5>
<p>Electrical materials for industries.</p>

</div>
</div>

</div>

</div>

</section>




<br></br>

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