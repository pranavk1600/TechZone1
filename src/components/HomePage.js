import React from "react";
import { Link } from "react-router-dom";
import techzoneHeroImage from "../images/techzone-hero.jpg";

function HomePage() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand fw-bold fs-3" href="/">
            <span className="text-warning">&lt;</span>TechZone<span className="text-warning">&gt;</span>
          </a>
          <div className="ms-auto">
            <Link to="/admin" className="btn btn-outline-light me-2">
              Admin Dashboard
            </Link>
            <Link to="/user" className="btn btn-outline-light me-2">
              User Dashboard
            </Link>
          </div>
        </div>
      </nav>

      <header
        className="text-white text-center py-5 position-relative overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${techzoneHeroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          animation: "pan-background 30s infinite alternate linear",
        }}
      >
        <style>
          {`
          @keyframes pan-background {
            0% { background-position: 0% 0%; }
            100% { background-position: 100% 100%; }
          }
          .hero-content {
            position: relative;
            z-index: 10;
            padding: 20px;
          }
          `}
        </style>

        <div className="container hero-content">
          <h1 className="display-3 fw-bolder mb-3" style={{ textShadow: "2px 2px 4px rgba(0, 0, 0, 0.9)", letterSpacing: "1px" }}>
            TechZone
          </h1>
          <p className="lead mt-3 fs-4" style={{ textShadow: "1px 1px 3px rgba(0, 0, 0, 0.8)" }}>
            Discover Cutting-Edge Laptops, Desktops, and Accessories for Every Need.
          </p>
          <Link to="/user" className="btn btn-warning btn-lg mt-4 px-5 py-3 fw-bold text-dark rounded-pill">
            Explore Our Collection <i className="fas fa-arrow-right ms-2"></i>
          </Link>
        </div>
      </header>

      <main className="flex-grow-1 bg-light py-5">
        <div className="container text-center py-5">
          <h2 className="fw-bolder mb-5 display-5">Why TechZone is Your Best Choice?</h2>
          <div className="row g-4 justify-content-center">
            <div className="col-md-4 col-sm-6 mb-3">
              <div className="card shadow-lg h-100 border-0 rounded-4 p-3">
                <div className="card-body d-flex flex-column align-items-center">
                  <div className="mb-4">
                    <i className="fas fa-star fa-3x text-primary"></i>
                  </div>
                  <h5 className="card-title fw-bold fs-4 mb-3">Premium Quality</h5>
                  <p className="card-text text-muted">
                    Handpicked laptops, desktops, and accessories ensuring peak performance and durability.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 col-sm-6 mb-3">
              <div className="card shadow-lg h-100 border-0 rounded-4 p-3">
                <div className="card-body d-flex flex-column align-items-center">
                  <div className="mb-4">
                    <i className="fas fa-truck-fast fa-3x text-success"></i>
                  </div>
                  <h5 className="card-title fw-bold fs-4 mb-3">Fast Delivery</h5>
                  <p className="card-text text-muted">
                    Get your tech gear delivered swiftly and securely, right to your doorstep.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 col-sm-6 mb-3">
              <div className="card shadow-lg h-100 border-0 rounded-4 p-3">
                <div className="card-body d-flex flex-column align-items-center">
                  <div className="mb-4">
                    <i className="fas fa-shield-alt fa-3x text-danger"></i>
                  </div>
                  <h5 className="card-title fw-bold fs-4 mb-3">Strong Security</h5>
                  <p className="card-text text-muted">
                    Shop with confidence! Your data and transactions are fully encrypted and protected.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-dark text-white text-center py-4">
        <p className="mb-1 fs-6">
          &copy; {new Date().getFullYear()} TechZone. All rights reserved.
        </p>
        <small className="text-muted">Contact: support@techzone.com | +91 98765 43210</small>
      </footer>
    </div>
  );
}

export default HomePage;
