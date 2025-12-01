import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className='mt-5' style={{ backgroundColor: "#111827", color: "#E6F1FF", padding: "3rem 1rem" }}>
      <div className="container">
        <div className="row">

          <div className="col-lg-4 mb-4">
              <Link to="/" className="d-flex align-items-center" style={{ textDecoration: "none" }}>
                      <h1 style={{ fontFamily: "Poppins", color: "#F3F4F6", margin: 0 }}>
            Raynott E-com
          </h1>
                      </Link>
            <p
              style={{
                fontFamily: "Inter",
                fontSize: "0.95rem",
                color: "#E6F1FF",
                lineHeight: "1.6",
              }}
            >
              Discover top brands and unique products from the US, Europe, Korea, Japan, and more — all in one place. Raynott e-com brings global shopping to you with fast delivery, trusted sellers, and smooth checkout.
            </p>
          </div>

     
          <div className="col-lg-4 mb-4">
            <h5 style={{ fontFamily: "Merriweather", fontWeight: "600", color: "#0A84FF" }}>
              Quick Links
            </h5>
            <Link to="/" style={linkStyle}>Home</Link>
            <Link to="/products" style={linkStyle}>Shop</Link>
            <Link to="/contact" style={linkStyle}>Contact</Link>
          </div>

       

      
          <div className="col-lg-4 mb-4">
            <h5 style={{ fontFamily: "Merriweather", fontWeight: "600", color: "#0A84FF" }}>
              Stay Connected
            </h5>
            <p style={{ fontFamily: "Inter", fontSize: "0.95rem", color: "#E6F1FF" }}>
              Subscribe for flash sales, new arrivals, and exclusive technology updates.
            </p>

            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
              <input
                type="email"
                placeholder="Enter your email"
                style={{
                  padding: "0.6rem",
                  borderRadius: "5px",
                  border: "none",
                  flex: 1,
                  outline: "none",
                }}
              />
              <button
                style={{
                  backgroundColor: "#0A84FF",
                  color: "#fff",
                  border: "none",
                  borderRadius: "5px",
                  padding: "0.6rem 1rem",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>

            <div style={{ display: "flex", gap: "1rem", fontSize: "1.6rem" }}>
              <a href="#" style={iconStyle}><i className="fab fa-facebook"></i></a>
              <a href="#" style={iconStyle}><i className="fab fa-instagram"></i></a>
              <a href="#" style={iconStyle}><i className="fab fa-linkedin"></i></a>
              <a href="#" style={iconStyle}><i className="fas fa-phone"></i></a>
            </div>
          </div>

        </div>

        <hr style={{ borderColor: "#123A4A", marginTop: "1.5rem" }} />


      </div>
    </footer>
  );
}

const linkStyle = {
  display: "block",
  color: "#E6F1FF",
  margin: "0.4rem 0",
  textDecoration: "none",
  fontFamily: "Inter",
  fontSize: "0.95rem",
  opacity: 0.8,
};

const iconStyle = {
  color: "#E6F1FF",
  opacity: 0.8,
  transition: "0.3s",
};

export default Footer;
