import React from "react";
import { Modal, Button, Form } from "react-bootstrap";

function ContactModal({ show, onClose }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks for reaching out! We'll get back soon 🍃");
    onClose();
  };

  return (
    <Modal show={show} onHide={onClose} centered backdrop="static" contentClassName="border-0 shadow-lg rounded-4">
      <Modal.Header closeButton className="border-0" style={{ background: "linear-gradient(135deg, #8B5E3C, #D4A373)", color: "white",}}>
        <Modal.Title className="fw-bold"> Contact Us</Modal.Title>
      </Modal.Header>

      <Modal.Body style={{backgroundColor: "#fffaf3", borderRadius: "0 0 1rem 1rem", padding: "1.5rem",}}>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="contactName">
            <Form.Label className="fw-semibold text-dark">Name</Form.Label>
            <Form.Control type="text" placeholder="Enter your name" required className="border-0 shadow-sm" style={{backgroundColor: "#fff7ed", borderRadius: "10px",}}/>
          </Form.Group>

          <Form.Group className="mb-3" controlId="contactEmail">
            <Form.Label className="fw-semibold text-dark">Email</Form.Label>
            <Form.Control type="email" placeholder="Enter your email" required className="border-0 shadow-sm" style={{ backgroundColor: "#fff7ed", borderRadius: "10px",}}/>
          </Form.Group>

          <Form.Group className="mb-3" controlId="contactMessage">
            <Form.Label className="fw-semibold text-dark">Message</Form.Label>
            <Form.Control as="textarea" rows={3} placeholder="Type your message here..." required className="border-0 shadow-sm" style={{ backgroundColor: "#fff7ed", borderRadius: "10px",}}/>
          </Form.Group>

          <div className="d-flex justify-content-end">
            <Button type="submit" className="px-4 rounded-pill" style={{ background: "linear-gradient(135deg, #D4A373, #8B5E3C)", border: "none",}}>Send Message</Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

export default ContactModal;
