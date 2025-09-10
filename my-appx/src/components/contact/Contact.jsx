import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>Contact Us</h2>
      <div className="contact-info">
        <p>Phone: +212 600 123 456</p>
        <p>Email: info@shoesstore.com</p>
        <p>Location: Casablanca, Morocco</p>
        <p>Hours: Mon - Sat (9am - 8pm)</p>
      </div>
      <h3>Complaint Form</h3>
      <form>
        <input type="text" placeholder="Full Name" required />
        <input type="tel" placeholder="Phone Number" required />
        <input type="email" placeholder="Email" required />
        <input type="text" placeholder="Subject" required />
        <textarea placeholder="Your Message" required></textarea>
        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

export default Contact;

