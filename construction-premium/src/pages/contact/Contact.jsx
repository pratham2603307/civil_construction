import { useState } from "react";
import styles from "./Contact.module.css";

export default function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Backend integration point
    console.log("Form Data:", formData);

    alert("Message submitted successfully!");
  };

  return (
    <div className={styles.contact}>

      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.overlay}></div>
        <h1>CONTACT US</h1>
      </section>

      {/* MAIN SECTION */}
      <section className={styles.contactContainer}>

        {/* LEFT SIDE - INFO */}
        <div className={styles.contactInfo}>
          <h2>GET IN TOUCH</h2>
          <p>
            We provide professional construction solutions tailored to your
            needs. Reach out and let’s build something great together.
          </p>

          <div className={styles.infoItem}>
            <h4>Address</h4>
            <p>Mumbai, India</p>
          </div>

          <div className={styles.infoItem}>
            <h4>Email</h4>
            <p>info@construction.com</p>
          </div>

          <div className={styles.infoItem}>
            <h4>Phone</h4>
            <p>+91 98765 43210</p>
          </div>
        </div>

        {/* RIGHT SIDE - FORM */}
        <form className={styles.contactForm} onSubmit={handleSubmit}>

          <div className={styles.row}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              onChange={handleChange}
            />
          </div>

          <div className={styles.row}>
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              onChange={handleChange}
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              onChange={handleChange}
            />
          </div>

          <textarea
            name="message"
            rows="6"
            placeholder="Your Message"
            required
            onChange={handleChange}
          ></textarea>

          <button type="submit">SEND MESSAGE</button>

        </form>

      </section>

    </div>
  );
}