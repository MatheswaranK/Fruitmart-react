import React from 'react';
function AboutSection() {
  return(
    <section id="aboutSection" className="container my-5 py-5 text-center" style={{background: 'linear-gradient(135deg, #e0f7fa, #e8f5e9)', borderRadius: '10px',}}>
      <h2 className="fw-bold mb-4 text-success">About Fruitmart</h2>
      <p className="lead text-muted mx-auto" style={{maxWidth: '700px'}}>
        At Fruitmart, we believe freshness is happiness. From the orchards to your table,
        every fruit is handpicked with care, ensuring you taste the pure joy of nature. 
        Our mission is simple — deliver quality, color, and nutrition right to your doorstep.
      </p>
    </section>
  )
}
export default AboutSection;
