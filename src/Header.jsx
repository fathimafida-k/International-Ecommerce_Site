import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { searchProductContext } from "./ContextApi";
import FilterPanel from "./FilterPanel";
import { all } from "axios";

function Header({ allproduct }) {
  const navigate = useNavigate();
  const { setSearchKey, searchKey } = useContext(searchProductContext);
  const [showFilter, setShowFilter] = useState(false);

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/");
  };

  return (
    <Navbar
      expand="lg"
      fixed="top"
      style={{
        padding: "0.7rem 1.5rem",
        backgroundColor: "#F8F9FC",
        boxShadow: "0 1px 6px rgba(6, 6, 6, 0.1)",
      }}
    >
      <Container fluid>
        
        <Link to="/" className="navbar-brand" style={{ textDecoration: "none" }}>
          <h3 style={{ fontFamily: "Poppins", color: "#0A84FF", margin: 0 }}>
            Raynott E-com
          </h3>
        </Link>

        <Navbar.Toggle aria-controls="main-navbar" />

      <Navbar.Collapse id="main-navbar" className="w-100 d-flex justify-content-between">


  <div style={{ width: "160px" }}></div>


  <div className="d-flex justify-content-center flex-grow-1">
    {allproduct ? (
  
      <input
        onChange={(e) => setSearchKey(e.target.value)}
        type="text"
        placeholder="Search"
        className="form-control"
        style={{
          maxWidth: "500px",
          background: "#F3F4F6",
          border: "1px solid rgba(0,0,0,0.2)",
          borderRadius: "10px",
          padding: "12px 18px",
        }}
      />
    ) : (
   
      <Nav className="d-flex gap-4 align-items-center">
        <Nav.Link as={Link} to="/" style={{ color: "#2B2D42", fontWeight: 500 }}>
          Home
        </Nav.Link>
        <Nav.Link as={Link} to="/all" style={{ color: "#2B2D42", fontWeight: 500 }}>
          Shop Now
        </Nav.Link>
      </Nav>
    )}
  </div>

  {/* RIGHT SECTION */}
  <Nav className="align-items-center" style={{ width: "160px", justifyContent: "flex-end" }}>
    {allproduct ? (
      // Filter button
      <div style={{ position: "relative" }}>
        <button
          onClick={() => setShowFilter(!showFilter)}
          className="btn"
          style={{
            color: "#1f1f34",
            fontWeight: "600",
            backgroundColor: "white",
            padding: "8px 14px",
            borderRadius: "8px",
            border: "1px solid rgba(0,0,0,0.2)",
          }}
        >
          Filters <i className="fa-solid fa-caret-down"></i>
        </button>

        {showFilter && (
          <div
            style={{
              position: "absolute",
              right: 0,
              top: "105%",
              zIndex: 1000,
            }}
          >
            <FilterPanel onClose={() => setShowFilter(false)} />
          </div>
        )}
      </div>
    ) : sessionStorage.getItem("token") ? (
      <button
        onClick={handleLogout}
        className="btn"
        style={{
          backgroundColor: "#0A84FF",
          color: "white",
          padding: "0.45rem 1.2rem",
          borderRadius: "6px",
          fontWeight: "600",
          letterSpacing: "0.3px",
        }}
      >
        Logout <i className="fa-solid fa-arrow-right-from-bracket"></i>
      </button>
    ) : (
      <Link
        to="/login"
        className="btn"
        style={{
          backgroundColor: "#0A84FF",
          color: "white",
          padding: "0.45rem 1.2rem",
          borderRadius: "6px",
          fontWeight: "600",
          letterSpacing: "0.3px",
        }}
      >
        Login
      </Link>
    )}
  </Nav>

</Navbar.Collapse>


      </Container>
    </Navbar>
  );
}

export default Header;
