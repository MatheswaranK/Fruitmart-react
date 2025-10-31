import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { toast } from "react-toastify";

function LoginModal({ show, onClose }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    toast.success(`Welcome, ${username || "guest"}`);
    onClose();
  };

  return (
    <Modal show={show} onHide={onClose} centered backdrop="static" contentClassName="border-0 shadow-lg rounded-4">
      <Modal.Header closeButton className="border-0" style={{background: "linear-gradient(135deg, #8B5E3C, #D4A373)", color: "white",}}>
        <Modal.Title className="fw-bold"> Welcome Back</Modal.Title>
      </Modal.Header>

      <Modal.Body style={{backgroundColor: "#fffaf3", borderRadius: "0 0 1rem 1rem", padding: "1.5rem",}}>
        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3" controlId="loginUsername">
            <Form.Label className="fw-semibold text-dark">Username</Form.Label>
            <Form.Control type="text" placeholder="Enter username" value={username} onChange={(e) => setUsername(e.target.value)} required className="border-0 shadow-sm" style={{ backgroundColor: "#fff7ed", borderRadius: "10px",}}/>
          </Form.Group>

          <Form.Group className="mb-4" controlId="loginPassword">
            <Form.Label className="fw-semibold text-dark">Password</Form.Label>
            <Form.Control type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} required className="border-0 shadow-sm" style={{ backgroundColor: "#fff7ed", borderRadius: "10px",}}/>
          </Form.Group>

          <div className="d-flex justify-content-between align-items-center">
            <Form.Check type="checkbox" label="Remember me" style={{ color: "#6b4f3b" }}/>
            <a href="#" style={{ fontSize: "0.9rem", color: "#8B5E3C", textDecoration: "none",}}>Forgot password?</a>
          </div>

          <div className="d-flex justify-content-end mt-4">
            <Button type="submit" className="px-4 rounded-pill" style={{ background: "linear-gradient(135deg, #D4A373, #8B5E3C)", border: "none",}}>Login</Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

export default LoginModal;
