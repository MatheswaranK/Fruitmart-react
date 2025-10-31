import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './CheckOut.css';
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

function CheckOut({ cart = [], clearCart }) {
  const navigate = useNavigate();
  const [address, setAddress] = useState("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = () => {
    console.log("Placing order..."); 
    if (!address.trim()) {
      alert("Please enter your address before placing the order!");
      return;
    }
    alert("Order placed successfully! Have a Good Day!");
    clearCart();
    navigate("/"); 
  };

  return (
    <div className="checkout-page">
      <h2 className="checkout-title">Checkout</h2>
      <div className="checkout-content">
        <div className="order-summary">
          <h4>Your Order Summary</h4>
          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            cart.map((item, index) => (
              <div className="checkout-item" key={index}>
                <img src={item.img} alt={item.name} className="checkout-img" />
                <div className="checkout-details">
                  <h5>{item.name}</h5>
                  <p>₹{item.price} /kg</p>
                </div>
              </div>
            ))
          )}
          <h4 className="total">Total: ₹{total}</h4>
        </div>

        <div className="address-section">
          <h4>Delivery Address</h4>
          <textarea className="address-input" placeholder="Enter your full address here..." value={address} onChange={(e) => setAddress(e.target.value)}/>
          <button className="place-order-btn" onClick={handlePlaceOrder}>Place Order</button>
        </div>
      </div>
    </div>
  );
}

export default CheckOut;
