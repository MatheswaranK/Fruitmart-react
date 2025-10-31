import React from "react";
import { Modal, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import apple from "../assets/apple.jpeg";
import banana from "../assets/banana.jpeg";
import grapes from "../assets/grapes.jpeg";
import orange from "../assets/orange.jpeg";
import strawberry from "../assets/strawberry.jpeg";
import mango from "../assets/mango.jpeg";
import papaya from "../assets/papaya.jpeg";
import pomegranate from "../assets/pomegranate.jpeg";
import kiwi from "../assets/kiwi.jpeg";
import watermelon from "../assets/watermelon.jpeg";
import pineapple from "../assets/pineapple.jpeg";
import dragonfruit from "../assets/dragonfruit.jpeg";
import blackberry from "../assets/blackberry.jpeg";
import tamrind from "../assets/tamrind.jpeg";
import guava from "../assets/guava.jpeg";
import olivefruit from "../assets/olivefruit.jpeg";
import cantaloupe from "../assets/cantaloupe.jpeg";
import pear from "../assets/pear.jpeg";
import plum from "../assets/plum.jpeg";
import lychee from "../assets/lychee.jpeg";
import coconut from "../assets/coconut.jpeg";
import avacado from "../assets/avacado.jpeg";
import custardapple from "../assets/custardapple.jpeg";
import gooseberry from "../assets/gooseberry.jpeg";
import dates from "../assets/dates.jpeg";
import almonds from "../assets/almonds.jpeg";
import cashewnuts from "../assets/cashewnuts.jpeg";
import walnut from "../assets/walnut.jpeg";
import pistachio from "../assets/pistachio.jpeg";
import currants from "../assets/currants.jpeg";
import hazelnut from "../assets/hazelnut.jpeg";
import amla from "../assets/amla.jpeg";

const CartModal = ({ show, onClose, cartItems, removeFromCart }) => {
  const navigate = useNavigate();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity, 0);

  return (
    <Modal show={show} onHide={onClose} centered backdrop="static" contentClassName="border-0 shadow-lg">
      <div style={{ background: "linear-gradient(145deg, #f2e3c6, #e3c598)", borderRadius: "12px", padding: "20px", boxShadow: "0 4px 10px rgba(0,0,0,0.3)",}}>
        <Modal.Header style={{borderBottom: "2px solid #a67c52", backgroundColor: "#dcb98a", borderRadius: "10px 10px 0 0",}} closeButton>
          <Modal.Title className="fw-bold" style={{ color: "#5a3d1e", fontFamily: "Georgia, serif" }}> Your Basket </Modal.Title>
        </Modal.Header>

        <Modal.Body style={{ backgroundColor: "#fffaf2", maxHeight: "350px", overflowY: "auto" }}>
          {cartItems.length === 0 ? (
            <p className="text-center text-muted">Your basket feels empty 🍃 fill that!</p>
          ) : (
            cartItems.map((item, index) => (
              <div key={index} className="d-flex justify-content-between align-items-center mb-3 p-2" style={{ backgroundColor: "#fff7e6", borderRadius: "8px", border: "1px solid #e0c79a", }}>
                <div className="d-flex align-items-center">
                  <img src={item.img} alt={item.name} style={{ width: "60px", height: "60px", borderRadius: "8px", objectFit: "cover", marginRight: "10px",}}/>
                  <div>
                    <h6 className="mb-1 fw-semibold" style={{ color: "#5a3d1e" }}>{item.name}</h6>
                    <small className="text-muted">₹{item.price} × {item.quantity} /kg</small>
                  </div>
                </div>
                <Button variant="outline-danger" size="sm" onClick={() => removeFromCart(item.name)} style={{borderColor: "#b85c38", color: "#b85c38", fontWeight: "600", }}>✖</Button>
              </div>
            ))
          )}
        </Modal.Body>

        {cartItems.length > 0 && (
          <Modal.Footer style={{backgroundColor: "#f9e6c1", borderTop: "2px solid #a67c52", borderRadius: "0 0 10px 10px",}}>
            <div className="w-100">
              <div className="d-flex justify-content-between mb-3 fw-semibold">
                <span style={{ color: "#5a3d1e" }}>Total</span>
                <span style={{ color: "#5a3d1e" }}>₹{total.toFixed(2)}</span>
              </div>

              <button className="btn w-100" style={{backgroundColor: "#b85c38", color: "#fff", fontWeight: "600", borderRadius: "8px",}} onClick={() => { onClose(); setTimeout(() => navigate("/checkout"), 300); }}> Proceed to Checkout </button>
            </div>
          </Modal.Footer>
        )}
      </div>
    </Modal>
  );
};

export default CartModal;
