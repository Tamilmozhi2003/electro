import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import Aos from 'aos';
import 'Aos/dist/aos.css';
import image5 from "../assets/images/p1.jpg";
import image6 from "../assets/images/p2.jpg";
import image7 from "../assets/images/p3.jpg";
import image8 from "../assets/images/p4.jpg";
import image9 from "../assets/images/p5.jpg";
import image10 from "../assets/images/p6.jpg";
import image11 from "../assets/images/p7.jpg";
import image12 from "../assets/images/p8.jpg";
function product() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor:'hsl(201, 91%, 37%)' }}
      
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

<h2 class="text-center fw-bold mb-5">Our Electrical Products</h2>

<div class="row g-4">



<div class="col-12 col-md-6 col-lg-3">

<div class="card shadow-sm h-100">

<div class="row g-0">

<div class="col-5">
<img src={image5}
class="img-fluid h-100"/>
</div>

<div class="col-7">
<div class="card-body p-2">

<h6 class="fw-bold">Modular Switch</h6>

<p class="small text-muted">
Stylish switches for modern homes and offices.
</p>

<h6 class="text-success">₹150</h6>

<button class="btn btn-success btn-sm">View Product</button>

</div>
</div>

</div>

</div>

</div>
<div class="col-12 col-md-6 col-lg-3">

<div class="card shadow-sm h-100">

<div class="row g-0">

<div class="col-5">
<img src={image6}
class="img-fluid h-100"/>
</div>

<div class="col-7">
<div class="card-body p-2">

<h6 class="fw-bold">Extension Board</h6>

<p class="small text-muted">
Multi-plug extension board with surge protection for home appliances.
</p>

<h6 class="text-success">₹350</h6>

<button class="btn btn-success btn-sm">View Product</button>

</div>
</div>

</div>

</div>

</div>

<div class="col-12 col-md-6 col-lg-3">

<div class="card shadow-sm h-100">

<div class="row g-0">

<div class="col-5">
<img src={image7}
class="img-fluid h-100"/>
</div>

<div class="col-7">
<div class="card-body p-2">

<h6 class="fw-bold">LED Tube Light</h6>

<p class="small text-muted">
Bright and energy-efficient LED tube light for homes and offices.
</p>

<h6 class="text-success">₹220</h6>

<button class="btn btn-success btn-sm">View Product</button>

</div>
</div>

</div>

</div>

</div>

<div class="col-12 col-md-6 col-lg-3">

<div class="card shadow-sm h-100">

<div class="row g-0">

<div class="col-5">
<img src={image8}
class="img-fluid h-100"/>
</div>

<div class="col-7">
<div class="card-body p-2">

<h6 class="fw-bold">Voltage Stabilizer</h6>

<p class="small text-muted">
Protects appliances from voltage fluctuations and power surges.
</p>

<h6 class="text-success">₹1450</h6>

<button class="btn btn-success btn-sm">View Product</button>

</div>
</div>

</div>

</div>

</div>
</div>

</div>
</section>
<section class="py-5 bg-light">

<div class="container">

<h2 class="text-center mb-5 fw-bold">FIND YOUR ELECTRICAL</h2>

<div class="row g-4">


<div class="col-6 col-md-3">
<div class="product-card">

<img src={image9} class="img-fluid"/>
</div>
<div class="product-title">Copper Electrical Wire</div>
<span class="price-tag">₹850</span>

</div>


<div class="col-6 col-md-3">
<div class="product-card">

<img src={image10} class="img-fluid"/>
</div>
<div class="product-title">LED Ceiling Light</div>
<span class="price-tag">₹1,200</span>

</div>


<div class="col-6 col-md-3">
<div class="product-card">

<img src={image11} class="img-fluid"/>
</div>
<div class="product-title">Modular Switch Board</div>
<span class="price-tag">₹450</span>

</div>


<div class="col-6 col-md-3">
<div class="product-card">

<img src={image12} class="img-fluid"/>
</div>
<div class="product-title">Mini Circuit Breaker</div>
<span class="price-tag">₹980</span>

</div>


</div>

</div>

</section>
<section class="py-5 bg-light">

<div class="container">

<h2 class="text-center fw-bold mb-5">Latest Electrical Blogs</h2>

<div class="row g-4">


<div class="col-12 col-md-6 col-lg-4">

<div class="card shadow-sm h-100 bg-warning-subtle">



<div class="card-body ">

<h5 class="fw-bold">Tips for Safe Home Electrical Wiring</h5>

<p class="text-muted small">
Learn essential safety tips for home electrical wiring to prevent
short circuits, overloads, and electrical hazards.
</p>

<button class="btn btn-primary btn-sm">Read More</button>

</div>

</div>

</div>



<div class="col-12 col-md-6 col-lg-4">

<div class="card shadow-sm h-100 bg-warning-subtle">



<div class="card-body">

<h5 class="fw-bold">Benefits of Using LED Lighting</h5>

<p class="text-muted small">
Discover how LED lighting can reduce energy consumption
and provide long-lasting illumination for homes and offices.
</p>

<button class="btn btn-primary btn-sm">Read More</button>

</div>

</div>

</div>



<div class="col-12 col-md-6 col-lg-4">

<div class="card shadow-sm h-100 bg-warning-subtle">



<div class="card-body">

<h5 class="fw-bold">Choosing the Right Electrical Switches</h5>

<p class="text-muted small">
Find out how to select modern and durable switches
that improve safety and style in your home.
</p>

<button class="btn btn-primary btn-sm">Read More</button>

</div>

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

export default product;