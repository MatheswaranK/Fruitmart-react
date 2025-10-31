import React from "react";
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

function FruitsSection({ addToCart }) {
  const fruits = [
    { name: "Apple", price: 250, img: apple },
    { name: "Banana", price: 120, img: banana },
    { name: "Grapes", price: 100, img: grapes },
    { name: "Orange", price: 130, img: orange },
    { name: "Strawberry", price: 400, img: strawberry },
    { name: "Mango", price: 100, img: mango },
    { name: "Papaya", price: 150, img: papaya },
    { name: "Pomegranate", price: 200, img: pomegranate },
    { name: "Kiwi", price: 250, img: kiwi },
    { name: "Watermelon", price: 150, img: watermelon },
    { name: "Pineapple", price: 200, img: pineapple },
    { name: "Dragonfruit", price: 300, img: dragonfruit },
    { name: "Blackberry", price: 400, img: blackberry },
    { name: "Tamrind", price: 150, img: tamrind },
    { name: "Guava", price: 150, img: guava },
    { name: "Olive", price: 300, img: olivefruit },
    { name: "Cantaloupe", price: 300, img: cantaloupe },
    { name: "Pear", price: 250, img: pear },
    { name: "Plum", price: 60, img: plum },
    { name: "Lychee", price: 250, img: lychee },
    { name: "Coconut", price: 100, img: coconut },
    { name: "Avocado", price: 300, img: avacado },
    { name: "Custard Apple", price: 250, img: custardapple },
    { name: "Gooseberry", price: 150, img: gooseberry },
    { name: "dates", price: 100, img: dates},
    { name: "almonds", price: 200, img: almonds},
    { name: "cashewnuts", price: 200, img: cashewnuts},
    { name: "walnut", price: 200, img: walnut},
    { name: "pistachio", price: 250, img: pistachio},
    { name: "currants", price: 300, img: currants},
    { name: "hazelnut", price: 350, img: hazelnut},
    { name: "amla", price: 200, img: amla}
  ];

  return (
    <section className="py-5" style={{ backgroundColor: "#fff7ed", borderRadius: "12px", paddingLeft: "40px", paddingRight: "40px", }}>
      <h2 className="text-center fw-bold mb-5 text-success">Our Fresh Fruits</h2>
      <div className="row justify-content-center g-4">
        {fruits.map((fruit, index) => (
          <div key={index} className="col-6 col-md-4 col-lg-3">
            <div className="card h-100 border-0 p-2 position-relative overflow-hidden" 
            style={{background: "rgba(255, 255, 255, 0.6)", boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.15)", backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)", borderRadius: "16px", border: "1px solid rgba(255, 255, 255, 0.2)", transition: "transform 0.3s ease, box-shadow 0.3s ease", }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.04)";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.15)";
                const shine = e.currentTarget.querySelector(".shine");
                shine.style.opacity = "1";
                shine.style.transform = "translateX(150%) rotate(25deg)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 8px 32px 0 rgba(31, 38, 135, 0.15)";
                const shine = e.currentTarget.querySelector(".shine");
                shine.style.opacity = "0";
                shine.style.transform = "translateX(-150%) rotate(25deg)";
              }}>

              <div className="shine" style={{
                  position: "absolute",
                  top: 0,
                  left: "-150%",
                  width: "50%",
                  height: "100%",
                  background: "linear-gradient(120deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.6) 50%, rgba(255,255,255,0) 100%)",
                  transform: "translateX(-150%) rotate(25deg)",
                  transition: "all 0.8s ease",
                  opacity: 0,
                  pointerEvents: "none",
                }}></div>

              <img src={fruit.img} alt={fruit.name} className="card-img-top" style={{height: "180px", objectFit: "cover", borderRadius: "12px",}}/>
              <div className="card-body text-center">
                <h5 className="fw-bold text-success">{fruit.name}</h5>
                <p className="mb-2 text-muted">₹{fruit.price}{" "}<small className="text-secondary">/kg</small></p>
                <button className="btn btn-success px-3 fw-bold" style={{background: "linear-gradient(90deg, #4CAF50, #2E7D32)", border: "none", borderRadius: "8px",}} onClick={() => addToCart(fruit)}>Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FruitsSection;
