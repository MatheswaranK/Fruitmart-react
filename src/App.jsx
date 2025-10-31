import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar";
import LoginModal from "./components/LoginModal";
import ContactModal from "./components/ContactModal";
import FruitsSection from "./components/FruitsSection";
import CartModal from "./components/CartModal";
import Footer from "./components/Footer";
import CheckOut from "./components/Checkout";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  useEffect(() => setShowLogin(true), [])

  const addToCart = (fruit) => {
    setCartItems((prev) => {
      const exists = prev.find((item) => item.name === fruit.name);
      if (exists) {
        toast.info(`${fruit.name} quantity updated`);
        return prev.map((item) =>
          item.name === fruit.name ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        toast.success(`${fruit.name} added to cart`);
        return [...prev, { ...fruit, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (name) => {
    setCartItems((prev) => prev.filter((item) => item.name !== name));
    toast.error(`${name} removed from cart`);
  };

  const clearCart = () => {
  setCartItems([]);
  toast.info("Cart cleared");
  };
 

return (
  <Router>
    <Navbar onLoginClick={() => setShowLogin(true)} onContactClick={() => setShowContact(true)} onCartClick={() => setShowCart(true)}/>

    <Routes>
      <Route path="/" element={<FruitsSection addToCart={addToCart} />}/>
      <Route path="/checkout" element={<CheckOut cart={cartItems} clearCart={clearCart} />}/>
    </Routes>

    <LoginModal show={showLogin} onClose={() => setShowLogin(false)}/>
    <ContactModal show={showContact} onClose={() => setShowContact(false)}/>
    <CartModal show={showCart} onClose={() => setShowCart(false)} cartItems={cartItems} removeFromCart={removeFromCart}/>
    <Footer/>
    <ToastContainer position="top-center" autoClose={1500}/>
  </Router>
);

}

export default App;
