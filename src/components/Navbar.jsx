import React from "react";
import { Navbar, Nav, Button, Badge } from "react-bootstrap";

function CustomNavbar({ onLoginClick, onContactClick, onCartClick, cartCount }) {
  return (
    <Navbar expand="lg" style={{ background: "linear-gradient(90deg, #a0522d, #d2691e)", boxShadow: "0 3px 10px rgba(0,0,0,0.15)",}} variant="dark" className="py-3">
      <div className="container">
        <Navbar.Brand href="#home" className="fw-bold fs-3" style={{color: "#fff8f0", fontFamily: "'Poppins', sans-serif", letterSpacing: "1px",}}>FruitMart</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav"/>
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <Nav>
            <Button variant="outline-light" className="me-3" style={{borderColor: "#ffe4b5", color: "#fff8f0", backgroundColor: "rgba(255, 255, 255, 0.1)",}} onClick={onLoginClick}>Login</Button>
            <Button variant="outline-light" className="me-3" style={{borderColor: "#ffe4b5", color: "#fff8f0", backgroundColor: "rgba(255, 255, 255, 0.1)",}} onClick={onContactClick}>Contact Us</Button>
            <Button variant="success" style={{background: "linear-gradient(90deg, #6b8e23, #8fbc8f)", border: "none", color: "#fff8f0", fontWeight: "600",}} onClick={onCartClick}>Cart{" "} {cartCount > 0 && (<Badge bg="light" text="dark" className="ms-1"> {cartCount} </Badge> )}</Button>
          </Nav>
        </Navbar.Collapse>
      </div>
    </Navbar>
  );
}

export default CustomNavbar;
