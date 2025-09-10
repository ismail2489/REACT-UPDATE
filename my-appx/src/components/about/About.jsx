import React from "react";
import "./About.css";

function About() {
  return (
    <section id="about" className="about">
      <h2>About Us</h2>
      <p>ShoesStore was founded with the mission of providing high-quality, stylish, and comfortable shoes. Our customers love us for our trendy collections and exceptional customer service.</p>
      <div className="reviews">
        <blockquote>"Great quality shoes and fast delivery!" - Sarah</blockquote>
        <blockquote>"I always find what I need at ShoesStore." - Ahmed</blockquote>
      </div>
    </section>
  );
}

export default About;
